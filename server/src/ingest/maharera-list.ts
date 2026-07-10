/**
 * Bulk ingestion of MahaRERA's published registered-projects list.
 *
 * This is the PRIMARY data path (the scraper is the fallback): MahaRERA
 * publishes downloadable lists of registered projects. Run this on a schedule
 * (cron, daily/weekly); verification then becomes a cache hit with no
 * per-request portal traffic at all.
 *
 * Usage:
 *   MAHARERA_LIST_URL=<csv-url> npm run ingest:maharera
 *   npm run ingest:maharera -- ./downloaded-list.csv   (local file)
 *
 * Expected CSV columns (header names matched case-insensitively, order-free):
 *   RegNo / Registration Number, Project Name, Promoter Name,
 *   District, Valid Till / Completion Date, Status (optional)
 */
import { readFileSync } from 'node:fs';
import { RegistryCache } from '../cache.js';
import type { ReraRecord } from '../types.js';

const CACHE_FILE = process.env.RERA_CACHE_FILE ?? new URL('../../data/registry.json', import.meta.url).pathname;

function parseCsv(text: string): Record<string, string>[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];
  const split = (l: string) =>
    (l.match(/("([^"]|"")*"|[^,]*)(,|$)/g) ?? [])
      .map((c) => c.replace(/,$/, '').replace(/^"|"$/g, '').replace(/""/g, '"').trim())
      .slice(0, -1);
  const header = split(lines[0]).map((h) => h.toLowerCase());
  return lines.slice(1).map((line) => {
    const cells = split(line);
    return Object.fromEntries(header.map((h, i) => [h, cells[i] ?? '']));
  });
}

function col(row: Record<string, string>, ...names: string[]): string {
  for (const key of Object.keys(row)) {
    if (names.some((n) => key.includes(n))) return row[key];
  }
  return '';
}

async function main() {
  const arg = process.argv[2];
  const url = process.env.MAHARERA_LIST_URL;
  let text: string;
  if (arg) {
    text = readFileSync(arg, 'utf8');
  } else if (url) {
    const res = await fetch(url, { headers: { 'User-Agent': 'LaunchNestReraVerifier/1.0' } });
    if (!res.ok) throw new Error(`list download failed: ${res.status}`);
    text = await res.text();
  } else {
    throw new Error('Pass a CSV path or set MAHARERA_LIST_URL');
  }

  const rows = parseCsv(text);
  const records: ReraRecord[] = [];
  for (const row of rows) {
    const id = col(row, 'regno', 'registration').toUpperCase().replace(/\s+/g, '');
    const projectName = col(row, 'project name', 'project');
    const promoter = col(row, 'promoter', 'developer');
    if (!id || !projectName || !promoter) continue;
    const statusText = col(row, 'status').toLowerCase();
    records.push({
      id,
      projectName,
      promoter,
      state: 'Maharashtra',
      district: col(row, 'district', 'location'),
      validTill: col(row, 'valid', 'completion'),
      status: statusText.includes('revok') ? 'revoked' : statusText.includes('lapse') ? 'lapsed' : statusText.includes('expir') ? 'expired' : 'registered',
      source: 'bulk_list',
      fetchedAt: Date.now(),
    });
  }

  const cache = new RegistryCache(CACHE_FILE);
  cache.upsertMany(records);
  console.log(`Ingested ${records.length} records → ${CACHE_FILE} (total ${cache.size()})`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
