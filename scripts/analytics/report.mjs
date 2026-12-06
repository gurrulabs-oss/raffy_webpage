#!/usr/bin/env node
// Builds report.md from analytics snapshot files (gsc.json, index.json, mixpanel.json).
// Usage: node scripts/analytics/report.mjs [--dir <snapshotDir>]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { analyze, TARGET } from './lib/indexing.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SNAP_ROOT = path.join(ROOT, '.lead', 'analytics');
const LOCALES = ['en', 'es', 'fr', 'pt', 'it', 'de', 'other'];

const argv = process.argv.slice(2);
const argVal = (name) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : undefined;
};

function datedDirs() {
  try {
    return fs.readdirSync(SNAP_ROOT, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(d.name))
      .map((d) => d.name).sort();
  } catch { return []; }
}

let dir = argVal('--dir');
let prevDate = null;
const dated = datedDirs();
if (dir) {
  dir = path.resolve(dir);
  const name = path.basename(dir);
  const before = dated.filter((d) => d < name);
  prevDate = before.length ? before[before.length - 1] : null;
} else {
  if (!dated.length) {
    console.error(`No snapshot directory found in ${SNAP_ROOT}. Run scripts/analytics/all.mjs first.`);
    process.exit(1);
  }
  dir = path.join(SNAP_ROOT, dated[dated.length - 1]);
  prevDate = dated.length > 1 ? dated[dated.length - 2] : null;
}
if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
  console.error(`Snapshot directory not found: ${dir}`);
  process.exit(1);
}

function load(file) {
  try { return JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')); } catch { return null; }
}
const gsc = load('gsc.json');
const idx = load('index.json');
const mp = load('mixpanel.json');
const na = (f) => `_Not available (${f} missing)_`;

// ---------- formatting helpers ----------
const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
const int = (v) => Math.round(num(v)).toLocaleString('en-US');
const pct = (v, d = 1) => `${(num(v) * 100).toFixed(d)}%`;
const pos = (v) => num(v).toFixed(1);
const delta = (cur, prev) => {
  cur = num(cur); prev = num(prev);
  if (prev === 0) return cur === 0 ? '0%' : 'new';
  const d = ((cur - prev) / prev) * 100;
  return `${d >= 0 ? '+' : ''}${d.toFixed(1)}%`;
};
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const table = (head, rows) => rows.length
  ? [`| ${head.join(' | ')} |`, `|${head.map(() => '---').join('|')}|`, ...rows.map((r) => `| ${r.map(esc).join(' | ')} |`)].join('\n')
  : '_No data._';
const pagePath = (p) => { try { const u = new URL(p); return u.pathname + u.search; } catch { return String(p ?? ''); } };

// ---------- GSC ----------
const arr = (v) => (Array.isArray(v) ? v : []);
function gscPages(win) {
  if (!win) return [];
  if (Array.isArray(win.pages) && win.pages.length) return win.pages;
  // fallback: sum rows by page
  const m = new Map();
  for (const r of arr(win.rows)) {
    const e = m.get(r.page) || { page: r.page, locale: r.locale, clicks: 0, impressions: 0, posW: 0 };
    e.clicks += num(r.clicks); e.impressions += num(r.impressions); e.posW += num(r.position) * num(r.impressions);
    m.set(r.page, e);
  }
  return [...m.values()].map((e) => ({
    page: e.page, locale: e.locale, clicks: e.clicks, impressions: e.impressions,
    ctr: e.impressions ? e.clicks / e.impressions : 0, position: e.impressions ? e.posW / e.impressions : 0,
  }));
}
function localeTotals(pages) {
  const t = {};
  for (const l of [...LOCALES, 'all']) t[l] = { clicks: 0, impressions: 0, posW: 0 };
  for (const p of pages) {
    const l = LOCALES.includes(p.locale) ? p.locale : 'other';
    for (const k of [l, 'all']) {
      t[k].clicks += num(p.clicks); t[k].impressions += num(p.impressions);
      t[k].posW += num(p.position) * num(p.impressions);
    }
  }
  return t;
}
function aggQueries(win) {
  const m = new Map();
  for (const r of arr(win?.rows)) {
    const key = `${r.query}\u0000${r.locale}`;
    const e = m.get(key) || { query: r.query, locale: r.locale, clicks: 0, impressions: 0, posW: 0 };
    e.clicks += num(r.clicks); e.impressions += num(r.impressions); e.posW += num(r.position) * num(r.impressions);
    m.set(key, e);
  }
  for (const e of m.values()) {
    e.ctr = e.impressions ? e.clicks / e.impressions : 0;
    e.position = e.impressions ? e.posW / e.impressions : 0;
  }
  return m;
}

function sectionTotals() {
  const cur = localeTotals(gscPages(gsc.current)); const prev = localeTotals(gscPages(gsc.previous));
  const rows = [...LOCALES, 'all'].map((l) => {
    const c = cur[l]; const p = prev[l];
    return [l, int(c.clicks), int(c.impressions), c.impressions ? pct(c.clicks / c.impressions, 2) : '0.00%',
      c.impressions ? pos(c.posW / c.impressions) : '-', delta(c.clicks, p.clicks), delta(c.impressions, p.impressions)];
  });
  return table(['Locale', 'Clicks', 'Impressions', 'CTR', 'Avg pos', 'Δ clicks', 'Δ impr.'], rows);
}
function sectionTop() {
  const rows = [...aggQueries(gsc.current).values()]
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, 20)
    .map((q) => [q.query, q.locale, int(q.clicks), int(q.impressions), pct(q.ctr, 2), pos(q.position)]);
  return table(['Query', 'Locale', 'Clicks', 'Impressions', 'CTR', 'Pos'], rows);
}
function sectionRising() {
  const cur = aggQueries(gsc.current); const prev = aggQueries(gsc.previous);
  const out = [];
  for (const [k, c] of cur) {
    const p = prev.get(k)?.impressions || 0;
    if (c.impressions >= 20 && (p === 0 || c.impressions >= p * 1.5)) out.push({ c, p, gain: c.impressions - p });
  }
  out.sort((a, b) => b.gain - a.gain);
  return table(['Query', 'Locale', 'Impr. prev → current', 'Δ', 'Clicks', 'Pos'],
    out.slice(0, 20).map(({ c, p }) => [c.query, c.locale, `${int(p)} → ${int(c.impressions)}`, delta(c.impressions, p), int(c.clicks), pos(c.position)]));
}
function sectionLowCtr() {
  const pages = gscPages(gsc.current);
  const rate = {};
  // Locale CTR (clicks / impressions): a per-page median collapses to 0 while most pages have few impressions.
  for (const l of LOCALES) {
    const lp = pages.filter((p) => (LOCALES.includes(p.locale) ? p.locale : 'other') === l);
    const impr = lp.reduce((s, p) => s + num(p.impressions), 0);
    rate[l] = impr ? lp.reduce((s, p) => s + num(p.clicks), 0) / impr : 0;
  }
  const rows = pages
    .filter((p) => { const l = LOCALES.includes(p.locale) ? p.locale : 'other'; return num(p.impressions) >= 100 && num(p.ctr) < rate[l] / 2; })
    .sort((a, b) => num(b.impressions) - num(a.impressions)).slice(0, 25)
    .map((p) => { const l = LOCALES.includes(p.locale) ? p.locale : 'other'; return [pagePath(p.page), p.locale, int(p.impressions), pct(p.ctr, 2), pct(rate[l], 2), pos(p.position)]; });
  return table(['Page', 'Locale', 'Impressions', 'CTR', 'Locale CTR', 'Pos'], rows);
}

// ---------- Mixpanel ----------
function sectionMixpanel() {
  const c = mp.current || {}; const p = mp.previous || {};
  const sum = (win, k) => arr(win.pages).reduce((a, x) => a + num(x[k]), 0);
  const topCta = (x) => {
    const e = Object.entries(x.downloadsByCta || {}).filter(([, n]) => num(n) > 0).sort((a, b) => num(b[1]) - num(a[1]))[0];
    return e ? `${e[0]} (${int(e[1])})` : '-';
  };
  const rows = [...arr(c.pages)].sort((a, b) => num(b.pageViews) - num(a.pageViews)).slice(0, 25)
    .map((x) => [x.path, int(x.pageViews), int(x.downloads),
      x.conversion != null ? pct(x.conversion, 2) : (num(x.pageViews) ? pct(num(x.downloads) / num(x.pageViews), 2) : '0.00%'), topCta(x)]);
  const cv = sum(c, 'pageViews'); const cd = sum(c, 'downloads'); const pv = sum(p, 'pageViews'); const pd = sum(p, 'downloads');
  const tot = table(['Metric', 'Current', 'Previous', 'Δ'], [
    ['Page views', int(cv), int(pv), delta(cv, pv)],
    ['Downloads', int(cd), int(pd), delta(cd, pd)],
    ['Conversion', cv ? pct(cd / cv, 2) : '0.00%', pv ? pct(pd / pv, 2) : '0.00%', delta(cv ? cd / cv : 0, pv ? pd / pv : 0)],
  ]);
  const ai = (o) => o && typeof o === 'object' ? o : {};
  const sources = [...new Set([...Object.keys(ai(c.aiReferrals)), ...Object.keys(ai(p.aiReferrals))])];
  const aiT = sources.length
    ? table(['AI source', 'Current', 'Previous', 'Δ'], sources.sort((a, b) => num(ai(c.aiReferrals)[b]) - num(ai(c.aiReferrals)[a]))
      .map((s) => [s, int(ai(c.aiReferrals)[s]), int(ai(p.aiReferrals)[s]), delta(ai(c.aiReferrals)[s], ai(p.aiReferrals)[s])]))
    : '_No AI referrals recorded._';
  const byPage = (w) => Object.entries(ai(w.aiByPage)).flatMap(([pg, o]) => Object.entries(ai(o)).map(([s, n]) => [`${pg}\u0000${s}`, num(n)]));
  const cp = new Map(byPage(c)); const pp = new Map(byPage(p));
  const aiPageT = cp.size || pp.size
    ? table(['Page', 'AI source', 'Current', 'Previous', 'Δ'], [...new Set([...cp.keys(), ...pp.keys()])]
      .sort((a, b) => (cp.get(b) || 0) - (cp.get(a) || 0) || a.localeCompare(b))
      .map((k) => { const [pg, s] = k.split('\u0000'); return [pg, s, int(cp.get(k) || 0), int(pp.get(k) || 0), delta(cp.get(k) || 0, pp.get(k) || 0)]; }))
    : '_No AI referrals recorded._';
  return [table(['Page', 'Views', 'Downloads', 'Conversion', 'Top CTA'], rows), '', '**Totals**', '', tot, '', '**AI referrals**', '', aiT, '', '**AI referrals by page**', '', aiPageT].join('\n');
}

function sectionToolFunnel() {
  const rows = arr(mp.current?.toolFunnel);
  if (!rows.length) return '_No tool events in the current window._';
  const step = (n, d) => (num(d) ? pct(num(n) / num(d), 1) : '-');
  const sorted = [...rows].sort((a, b) => num(b.submitted) - num(a.submitted) || String(a.tool).localeCompare(String(b.tool)) || String(a.locale).localeCompare(String(b.locale)));
  return [
    table(['Tool', 'Locale', 'Submitted', 'Results shown', 'Submit → Results', 'Downloaded', 'Results → Download', 'Submit → Download'],
      sorted.map((r) => [r.tool, r.locale, int(r.submitted), int(r.resultsShown), step(r.resultsShown, r.submitted),
        int(r.downloaded), step(r.downloaded, r.resultsShown), step(r.downloaded, r.submitted)])),
    '',
    '_Distinct visitors per tool and locale. Results and Download count only when they happen at or after the previous step (same second counts), on the same path._',
  ].join('\n');
}

// ---------- Indexing ----------
// Prior snapshots = sibling dated dirs of the report dir that have an index.json.
function priorIndexSnaps() {
  const parent = path.dirname(dir);
  const readJson = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };
  try {
    return fs.readdirSync(parent, { withFileTypes: true })
      .filter((d) => d.isDirectory() && /^\d{4}-\d{2}-\d{2}$/.test(d.name) && d.name < date)
      .map((d) => ({ date: d.name, idx: readJson(path.join(parent, d.name, 'index.json')) }))
      .filter((s) => s.idx).sort((a, b) => a.date.localeCompare(b.date));
  } catch { return []; }
}
const kv = (o) => Object.entries(o).filter(([, v]) => v != null && typeof v !== 'object').map(([k, v]) => `${k} ${v}`).join(', ');
function sitemapLine(sm) {
  if (!sm || typeof sm !== 'object') return null;
  const contents = Array.isArray(sm.contents) ? sm.contents.map((c) => `${c.type || 'urls'} submitted ${c.submitted ?? '?'} / indexed ${c.indexed ?? '?'}`).join('; ')
    : sm.contents && typeof sm.contents === 'object' ? `submitted ${sm.contents.submitted ?? '?'} / indexed ${sm.contents.indexed ?? '?'}` : '';
  const f = ['lastDownloaded', 'isPending', 'errors', 'warnings'].filter((k) => sm[k] != null).map((k) => `${k} ${sm[k]}`).join(', ');
  return `- Sitemap in Search Console: ${[f, contents].filter(Boolean).join(' | ') || kv(sm) || 'no details'}`;
}
function probableCause(url, audit, coverage) {
  const p = arr(audit?.pages).find((x) => x.url === url);
  if (!p) return coverage || '-';
  if (p.cause) return p.cause;
  const bits = [p.depthOwnHome != null && `depth ${p.depthOwnHome}`, p.inbound != null && `inbound ${p.inbound}`, arr(p.flags).length && `flags ${p.flags.join(', ')}`].filter(Boolean);
  return bits.length ? bits.join(', ') : coverage || '-';
}
function sectionIndex() {
  const s = idx.summary || {};
  const sub = idx.sitemapSubmitted;
  const subTxt = sub === true ? 'yes' : sub === 'skipped' ? 'skipped' : 'no (resubmit manually in Search Console)';
  const h = analyze({ date, idx }, priorIndexSnaps());
  const t = h.target;
  const audit = (() => { try { return JSON.parse(fs.readFileSync(path.join(dir, 'site-audit.json'), 'utf8')); } catch { return null; } })();
  const lines = [
    `- Total checked: ${int(s.total)} | Indexed: ${int(s.indexed)} | Not indexed: ${int(s.notIndexed)} | Errors: ${int(s.errors)}`,
    `- Target pages (excluding legal/trust): ${int(t.tIndexed)}/${int(t.tTotal)} indexed (${t.tTotal ? pct(t.tIndexed / t.tTotal, 0) : '-'}) vs target ${pct(TARGET, 0)} = ${int(t.goal)} pages ${t.tIndexed >= t.goal ? '(met)' : `(${int(t.goal - t.tIndexed)} short)`}`,
    `- Sitemap resubmitted: ${subTxt}${idx.sitemapUrl ? ` (${idx.sitemapUrl})` : ''}`,
  ];
  const sm = sitemapLine(idx.sitemap);
  if (sm) lines.push(sm);
  lines.push('', '**Indexed trend**', '',
    table(['Date', 'Indexed / total', 'Target pages indexed'], h.trend.map((r) => [r.date, `${int(r.indexed)}/${int(r.total)}`, `${int(r.tIndexed)}/${int(r.tTotal)}`])), '');
  lines.push(`**Newly non-indexed** (indexed in ${h.trend.length > 1 ? h.trend[h.trend.length - 2].date : 'previous snapshot'}, not now)`, '');
  const byUrl = new Map(arr(idx.results).map((r) => [r.url, r]));
  lines.push(h.trend.length < 2 ? '_No previous snapshot to compare._'
    : h.newly.length ? table(['URL', 'Coverage state'], h.newly.map((u) => [pagePath(u), byUrl.get(u)?.coverageState || '-'])) : '_None._', '');
  lines.push('**Non-indexed ≥2 weeks** (not indexed in every snapshot back to ≥13 days ago; legal/trust excluded)', '',
    h.long.length ? table(['URL', 'Out since', 'Probable cause'], h.long.map((l) => [pagePath(l.url), l.since, probableCause(l.url, audit, l.coverageState)]))
      : '_None._', '');
  const need = arr(idx.needsManualRequest);
  if (!need.length) lines.push('_No URLs need a manual indexing request._');
  else lines.push('**Needs manual "Request indexing" in Search Console**', '',
    table(['URL', 'Coverage state'], need.map((u) => [u, byUrl.get(u)?.coverageState || byUrl.get(u)?.error || '-'])));
  return lines.join('\n');
}

// ---------- Assemble ----------
const range = gsc?.range || mp?.range || idx?.range || {};
const fmtR = (r) => (Array.isArray(r) ? `${r[0]} → ${r[1]}` : 'n/a');
const sources = [['gsc.json', gsc], ['index.json', idx], ['mixpanel.json', mp]]
  .map(([f, v]) => `${f} ${v ? 'yes' : 'no'}`).join(', ');
const date = path.basename(dir);
const safe = (fn, file, data) => {
  if (!data) return na(file);
  try { return fn(); } catch (e) { return `_Error building section: ${e.message}_`; }
};

const md = [
  `# Raffy analytics report - ${date}`,
  '',
  `- Current window: ${fmtR(range.current)}`,
  `- Previous window: ${fmtR(range.previous)}`,
  `- Generated: ${gsc?.generatedAt || mp?.generatedAt || idx?.generatedAt || 'n/a'}`,
  `- Data sources: ${sources}`,
  `- Previous snapshot: ${prevDate || 'none'}`,
  '',
  '## Totals by locale', '', safe(sectionTotals, 'gsc.json', gsc), '',
  '## Top 20 queries', '', safe(sectionTop, 'gsc.json', gsc), '',
  '## Rising queries', '', safe(sectionRising, 'gsc.json', gsc), '',
  '## High impressions, low CTR pages', '', safe(sectionLowCtr, 'gsc.json', gsc), '',
  '## Page → download conversion', '', safe(sectionMixpanel, 'mixpanel.json', mp), '',
  '## Tool funnel', '', safe(sectionToolFunnel, 'mixpanel.json', mp), '',
  '## Indexing', '', safe(sectionIndex, 'index.json', idx), '',
].join('\n');

const out = path.join(dir, 'report.md');
fs.writeFileSync(out, md);
console.log(out);
