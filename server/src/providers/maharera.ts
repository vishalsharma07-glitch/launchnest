import * as cheerio from 'cheerio';
import type { ReraRecord } from '../types.js';
import type { ReraProvider } from './types.js';
import { normalizeId } from '../formats.js';

/**
 * MahaRERA public project search scraper.
 *
 * The portal (maharera.maharashtra.gov.in) is a public government registry —
 * the RERA Act mandates these disclosures. We still scrape politely:
 *   - one request at a time, min 3s apart (configurable)
 *   - honest User-Agent identifying the service
 *   - one retry, then give up and let the caller queue manual review
 *
 * The search endpoint is a GET with query params (Drupal search page). If the
 * portal revises its markup, parsing fails softly: lookup() throws, the
 * verdict becomes manual_review, and nothing user-facing breaks. Selectors
 * are label-driven (find text near "Promoter", "Project Name", …) rather than
 * class-name-driven, to survive cosmetic redesigns.
 *
 * Set MAHARERA_SEARCH_URL to override the endpoint. `{regno}` is replaced
 * with the registration number.
 */
const DEFAULT_SEARCH_URL =
  'https://maharera.maharashtra.gov.in/projects-search-result?project_name=&project_location=&project_completion_date=&project_state=27&project_district=&carpetAreas=&completionPercentages=&project_regno={regno}&op=Search';

const USER_AGENT =
  'LaunchNestReraVerifier/1.0 (+registration verification for listings; contact: admin@launchnest.example)';

export interface MahareraOptions {
  searchUrl?: string;
  minIntervalMs?: number;
  timeoutMs?: number;
  /** injectable for tests */
  fetchImpl?: typeof fetch;
}

export class MahareraProvider implements ReraProvider {
  readonly state = 'Maharashtra';
  private searchUrl: string;
  private minIntervalMs: number;
  private timeoutMs: number;
  private fetchImpl: typeof fetch;
  private lastRequestAt = 0;
  private queue: Promise<unknown> = Promise.resolve();

  constructor(opts: MahareraOptions = {}) {
    this.searchUrl = opts.searchUrl ?? process.env.MAHARERA_SEARCH_URL ?? DEFAULT_SEARCH_URL;
    this.minIntervalMs = opts.minIntervalMs ?? 3000;
    this.timeoutMs = opts.timeoutMs ?? 20000;
    this.fetchImpl = opts.fetchImpl ?? fetch;
  }

  lookup(id: string): Promise<ReraRecord | null> {
    // Serialize all portal traffic through one lane with a polite gap.
    const run = this.queue.then(() => this.throttledLookup(id));
    this.queue = run.catch(() => {});
    return run;
  }

  private async throttledLookup(id: string): Promise<ReraRecord | null> {
    const wait = this.lastRequestAt + this.minIntervalMs - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    this.lastRequestAt = Date.now();

    const clean = normalizeId(id);
    const url = this.searchUrl.replace('{regno}', encodeURIComponent(clean));
    const html = await this.get(url);
    return parseMahareraSearch(html, clean);
  }

  private async get(url: string, attempt = 1): Promise<string> {
    try {
      const res = await this.fetchImpl(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'text/html' },
        signal: AbortSignal.timeout(this.timeoutMs),
      });
      if (!res.ok) throw new Error(`portal responded ${res.status}`);
      return await res.text();
    } catch (e) {
      if (attempt < 2) {
        await new Promise((r) => setTimeout(r, 2000));
        return this.get(url, attempt + 1);
      }
      throw e;
    }
  }
}

/**
 * Parse a MahaRERA search-results page for one registration number.
 * Label-driven and layout-agnostic: finds the smallest container holding the
 * reg no, then reads labeled fields inside it, falling back to table cells.
 * Exported for fixture tests.
 */
export function parseMahareraSearch(html: string, regno: string): ReraRecord | null {
  const $ = cheerio.load(html);
  const needle = regno.toUpperCase();

  // Smallest element whose text contains the reg no
  let container: cheerio.Cheerio<never> | null = null;
  $('tr, li, article, div').each((_, el) => {
    const $el = $(el as never);
    const text = $el.text().toUpperCase();
    if (!text.includes(needle)) return;
    if (container === null || $el.text().length < container.text().length) {
      // ignore page-level wrappers that contain everything
      if ($el.find('tr, article').length <= 1) container = $el as never;
    }
  });
  if (container === null) return null;
  const $c = $(container as never);

  // cheerio's .text() concatenates block elements with no separator, which
  // would bleed one labeled field into the next — so work line-wise instead.
  const lines: string[] = [];
  $c.find('h1, h2, h3, h4, p, li, td, th').each((_, el) => {
    const t = $(el).text().replace(/\s+/g, ' ').trim();
    if (t) lines.push(t);
  });
  if (lines.length === 0) lines.push($c.text().replace(/\s+/g, ' ').trim());
  const txt = lines.join('\n');

  const labeled = (labels: string[]): string | null => {
    for (const label of labels) {
      const m = txt.match(new RegExp(`${label}\\s*[:\\-]\\s*([^\\n|]{2,120})`, 'i'));
      if (m) {
        const v = m[1].trim();
        if (v && !new RegExp(label, 'i').test(v)) return v;
      }
    }
    return null;
  };

  // Table-row layout: cells in the registered-projects list are ordered
  // [sr, project, promoter, district/location, ..., status/validity]
  const cells = $c.is('tr') ? $c.find('td').map((_, td) => $(td).text().trim()).get() : [];
  // Card layout: the project name is usually the card heading.
  const heading = $c.find('h1, h2, h3, h4').first().text().replace(/\s+/g, ' ').trim() || null;

  const projectName =
    labeled(['Project Name']) ?? heading ?? (cells.length >= 3 ? cells[1] : null);
  const promoter =
    labeled(['Promoter(?: Name)?', 'Developer']) ?? (cells.length >= 3 ? cells[2] : null);
  const district = labeled(['District', 'Location']) ?? (cells.length >= 4 ? cells[3] : '') ?? '';
  const validTill =
    labeled(['Valid (?:Till|Upto|Up to)', 'Completion Date', 'Proposed Date']) ??
    cells.find((c) => /\d{2}[/-]\d{2}[/-]\d{4}/.test(c)) ??
    '';

  if (!projectName || !promoter) return null;

  const fullText = txt.toLowerCase();
  const status: ReraRecord['status'] = fullText.includes('revoked')
    ? 'revoked'
    : fullText.includes('lapsed')
      ? 'lapsed'
      : fullText.includes('expired')
        ? 'expired'
        : 'registered';

  return {
    id: regno,
    projectName: projectName.replace(/\s+/g, ' ').trim(),
    promoter: promoter.replace(/\s+/g, ' ').trim(),
    state: 'Maharashtra',
    district: district.replace(/\s+/g, ' ').trim(),
    validTill: validTill.trim(),
    status,
    source: 'live_scrape',
    fetchedAt: Date.now(),
  };
}
