import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseMahareraSearch } from '../src/providers/maharera.js';

const html = readFileSync(new URL('./fixtures/maharera-search.html', import.meta.url), 'utf8');

test('parses a registered project from card layout', () => {
  const r = parseMahareraSearch(html, 'P51800055555');
  assert.ok(r);
  assert.equal(r.projectName, 'Sunrise Palms Phase II');
  assert.equal(r.promoter, 'Sunrise Realty LLP');
  assert.equal(r.district, 'Mumbai Suburban');
  assert.equal(r.validTill, '30/06/2028');
  assert.equal(r.status, 'registered');
  assert.equal(r.source, 'live_scrape');
});

test('detects expired registrations', () => {
  const r = parseMahareraSearch(html, 'P51700088888');
  assert.ok(r);
  assert.equal(r.status, 'expired');
  assert.equal(r.promoter, 'Harbour Gate Developers Pvt Ltd');
});

test('parses table-row layout', () => {
  const r = parseMahareraSearch(html, 'P52100099999');
  assert.ok(r);
  assert.match(r.projectName, /Verdant Enclave/);
  assert.equal(r.promoter, 'Verdant Estates Pune LLP');
  assert.equal(r.district, 'Pune');
  assert.equal(r.validTill, '15/09/2029');
});

test('returns null when the number is not on the page', () => {
  assert.equal(parseMahareraSearch(html, 'P51800000000'), null);
});

test('returns null for an empty results page', () => {
  assert.equal(parseMahareraSearch('<html><body><div>No records found</div></body></html>', 'P51800055555'), null);
});
