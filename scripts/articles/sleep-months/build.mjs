// Builds the month-by-month sleep schedule pages (4, 6, 9 months). Usage: node scripts/articles/sleep-months/build.mjs [locale…]
// All visible text lives in <locale>.mjs next to this file; data, sums and markup live here.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { predict } from "../../../tools/next-nap.js";
import { countWords, minutesFor } from "../read_time.mjs";

const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, "../../..");
const SITE = "https://www.raffyparenting.com", PLAY = "https://play.google.com/store/apps/details?id=com.gurrulabs.raffy", DATE = "2026-12-22";
const LOCALES = ["en", "es", "fr", "pt", "it", "de"], NS = [4, 6, 9];
const FILES = {
  en: (n) => `en/articles/${n}-month-old-sleep-schedule.html`,
  es: (n) => `es/articulos/horario-sueno-bebe-${n}-meses.html`,
  fr: (n) => `fr/articles/sommeil-bebe-${n}-mois-journee-type.html`,
  pt: (n) => `pt/artigos/rotina-sono-bebe-${n}-meses.html`,
  it: (n) => `it/articoli/routine-sonno-neonato-${n}-mesi.html`,
  de: (n) => `de/ratgeber/schlafplan-baby-${n}-monate.html`,
};
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "seo/articles.manifest.json"), "utf8"));
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "seo.config.json"), "utf8"));
const routes = (id) => { const p = manifest.pages.find((x) => x.id === id); assert(p, `manifest id ${id}`); return p.routes; };

// ---------- data ----------
const AGES = {
  4: { win: [90, 150], naps: [3, 4], bed: ["19:30", "21:00"], days: ["4a", "4b"], wokeAt: "9:30" },
  6: { win: [120, 180], naps: [3, 3], bed: ["19:00", "20:30"], days: ["6a", "6b"], wokeAt: "10:00" },
  9: { win: [150, 210], naps: [2, 2], bed: ["19:00", "20:30"], days: ["9a", "9b"], wokeAt: "10:30" },
};
const DAYS = {
  "6a": { age: 6, wake: "6:30", naps: ["8:45-10:00", "12:30-14:00", "16:30-17:00"], bed: "19:45" },
  "6b": { age: 6, wake: "7:45", naps: ["10:00-11:15", "13:45-15:15", "17:30-18:00"], bed: "20:30" },
  "6c": { age: 6, wake: "7:00", naps: ["9:00-9:40", "12:00-12:45", "15:15-16:00"], bed: "19:00" },
  "4a": { age: 4, wake: "7:00", naps: ["8:30-9:30", "11:15-12:30", "14:15-15:15", "17:00-17:30"], bed: "19:30" },
  "4b": { age: 4, wake: "7:00", naps: ["9:00-10:15", "12:15-13:45", "16:00-17:00"], bed: "19:30" },
  "9a": { age: 9, wake: "6:15", naps: ["9:15-10:30", "13:45-15:30"], bed: "19:00" },
  "9b": { age: 9, wake: "7:45", naps: ["10:30-11:45", "15:00-16:30"], bed: "20:00" },
};
const min = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };

// Checks a sample day against the age ranges and returns its sums.
function sums(id) {
  const d = DAYS[id], a = AGES[d.age], naps = d.naps.map((n) => n.split("-").map(min)), wake = min(d.wake), bed = min(d.bed);
  const awake = naps.map(([s], i) => s - (i ? naps[i - 1][1] : wake)).concat(bed - naps.at(-1)[1]);
  const napSum = naps.reduce((t, [s, e]) => t + e - s, 0), night = 1440 - bed + wake, total = napSum + night;
  for (const w of awake) assert(w >= a.win[0] && w <= a.win[1], `${id}: awake ${w} min out of range`);
  assert(total >= 720 && total <= 960, `${id}: total ${total}`);
  assert(naps.length >= a.naps[0] && naps.length <= a.naps[1], `${id}: naps`);
  assert(bed >= min(a.bed[0]) && bed <= min(a.bed[1]), `${id}: bedtime`);
  assert.equal(awake.reduce((x, y) => x + y) + total, 1440, id);
  return { naps, wake, bed, awake, napSum, night, total };
}
Object.keys(DAYS).forEach(sums);

const U = {
  who: "https://www.who.int/news/item/24-04-2019-to-grow-up-healthy-children-need-to-sit-less-and-play-more",
  aasm: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4877308/",
  penn: "https://pubmed.ncbi.nlm.nih.gov/30420470/",
  perkin: "https://pubmed.ncbi.nlm.nih.gov/29987321/",
  aapSleep: "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Getting-Your-Baby-To-Sleep.aspx",
  aapSolids: "https://www.healthychildren.org/English/ages-stages/baby/feeding-nutrition/Pages/Starting-Solid-Foods.aspx",
  apnea: "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Sleep-Apnea-Detection.aspx",
  nhs: "https://www.nhs.uk/conditions/baby/caring-for-a-newborn/helping-your-baby-to-sleep/",
  nhsSep: "https://www.nhs.uk/conditions/baby/babys-development/behaviour/separation-anxiety/",
  hbNaps: "https://huckleberrycare.com/blog/baby-sleep-schedule-by-age-nap-and-sleep-chart",
  hbWin: "https://huckleberrycare.com/blog/first-year-of-sleep-expectations",
  hbShort: "https://huckleberrycare.com/blog/5-reasons-your-babys-naps-are-too-short",
  hbEarly: "https://huckleberrycare.com/blog/10-hidden-reasons-your-child-keeps-waking-too-early",
  hb43: "https://huckleberrycare.com/blog/4-to-3-nap-transition",
  hb32: "https://huckleberrycare.com/blog/3-to-2-nap-transition",
  hb21: "https://huckleberrycare.com/blog/2-to-1-nap-transition",
};
const HB = { 4: ["hbNaps", "hbWin", "hb43", "hbShort", "hbEarly"], 6: ["hbNaps", "hbWin", "hb32", "hbShort", "hbEarly"], 9: ["hbNaps", "hbWin", "hb21", "hbShort", "hbEarly"] };

const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const MOON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>';
const STARS = '<i class="tw" style="--x:30%;--y:24%;--s:3px;--p:3s;--d:0s"></i><i class="tw" style="--x:74%;--y:72%;--s:2.5px;--p:4s;--d:-1.3s"></i>';
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const plain = (s) => s.replace(/<[^>]+>/g, "");
const img = (src, alt, w, h, extra = 'loading="lazy"') => `<img src="${src}" alt="${attr(alt)}"${w ? ` width="${w}" height="${h}"` : ""} decoding="async" ${extra}>`;
// publisher goes on one line after author, the way seo_sync.mjs rewrites it.
const ld = (o) => `<script type="application/ld+json">\n${JSON.stringify(o, null, 2).replace(/("author": \{[^}]*\},\n)/, '$1    "publisher": {"@type": "Organization", "name": "Raffy"},\n')}\n  </script>`;

async function build(loc) {
  const file = (n) => FILES[loc](n), base = `/${path.posix.dirname(file(4))}`;
  const rel = (route) => path.posix.relative(base, route) + (route.endsWith("/") ? "/" : "");
  const href = (id) => rel(routes(id)[loc]);
  const h = {
    own: (id, label) => `<a href="${href(id)}">${label}</a>`,
    ext: (key, label) => { assert(U[key], key); return `<a href="${U[key]}" target="_blank" rel="noopener">${label}</a>`; },
    ev: (label) => `<span class="tag-ev">${label}</span>`,
    pr: (label) => `<a href="#sources" style="text-decoration:none"><span class="tag-pr">${label}</span></a>`,
  };
  const t = (await import(`./${loc}.mjs`)).default(h);
  const EV = `<span class="tag-ev">${t.tags.ev}</span>`, PR = `<span class="tag-pr">${t.tags.pr}</span>`, RA = `<span class="tag-pr">${t.tags.raffy}</span>`;

  // ---------- pieces taken from the locale's live evidence page ----------
  const liveRoute = routes("article_sleep_coach_evidence")[loc], liveSlug = path.posix.basename(liveRoute, ".html");
  const live = fs.readFileSync(path.join(ROOT, liveRoute), "utf8");
  const cut = (re) => { const m = live.match(re); assert(m, `${loc}: ${re}`); return m[0]; };
  const headLinks = cut(/<link rel="preconnect"[\s\S]*?href="\.\.\/\.\.\/sleep\.css">/);
  const header = cut(/<header class="site-header">[\s\S]*?<\/header>/), footer = cut(/<footer[\s\S]*?<\/footer>/), dock = cut(/<aside class="s-dock"[\s\S]*?<\/aside>/);
  const cta = cut(/<section class="container" id="cta"[\s\S]*?<\/section>/).replace(/<h2>[\s\S]*?<\/p>/, `<h2>${t.cta.h2}</h2>\n          <p>${t.cta.p}</p>`);
  const sky = cut(/<div class="cb-sky"[\s\S]*?<\/div>/), upd = cut(/<span class="upd">[\s\S]*?<\/span>/).replace(/<time[\s\S]*<\/time>/, `<time datetime="${DATE}">${t.updated}</time>`);
  const ogLocale = cut(/<meta property="og:locale" content="[^"]+">/), inLanguage = cut(/"inLanguage": "[^"]+"/).split('"')[3];
  const items = live.match(/<li><span><span class="org">[\s\S]*?<\/li>/g);
  const liveSrc = (key) => { const li = items.filter((x) => x.includes(U[key])); assert.equal(li.length, 1, `${loc}: source ${key}`); return li[0]; };
  const ext = cut(/<svg[^>]*><path d="M14 4h6v6[\s\S]*?<\/svg>/);
  const newSrc = ([org, key, title, note]) => `<li><span><span class="org">${org}</span><a href="${U[key]}" target="_blank" rel="noopener">${title}${ext}</a> <small>${note}</small></span></li>`;
  const own = (s, slug) => s.replaceAll("sleep-evidence-", "sleep-month-").replaceAll(`data-article-slug="${liveSlug}"`, `data-article-slug="${slug}"`);

  // ---------- formats ----------
  const F = t.fmt;
  const clock = (s) => F.time(min(s));
  const bedRange = (n) => F.timeRange(...AGES[n].bed.map(min));
  const winRange = (n) => F.durRange(...AGES[n].win);
  const napsRange = (n) => { const [a, b] = AGES[n].naps; return a === b ? `${a}` : `${a}–${b}`; };
  const months = (n) => t.months(n);

  function day(id) {
    const s = sums(id), T0 = 300, SPAN = 1020, p = (m) => `${(m / SPAN * 100).toFixed(2)}%`, at = (a, b) => `style="--l:${p(a - T0)};--w:${p(b - a)}"`;
    const gaps = s.awake.map((w, i) => { const from = i ? s.naps[i - 1][1] : s.wake; return `<span class="aw" ${at(from, from + w)}>${F.dur(w)}</span>`; }).join("");
    return `<div class="day"><div class="day-h"><h3>${t.days[id]}</h3><p>${t.day.sum(F.dur(s.total), F.dur(s.night), F.dur(s.napSum))}</p></div>
            <div class="rib" aria-hidden="true"><span class="ni" ${at(T0, s.wake)}>${STARS}</span>${gaps}${s.naps.map(([a, b]) => `<span class="nap" ${at(a, b)}>${b - a >= 60 ? `<b>${F.dur(b - a)}</b>` : ""}</span>`).join("")}<span class="ni end" ${at(s.bed, T0 + SPAN)}>${STARS}${MOON}</span>${[6, 9, 12, 15, 18, 21].map((x) => `<span class="hr" style="--l:${p(x * 60 - T0)}">${F.tick(x)}</span>`).join("")}</div>
            <ol><li><time>${F.time(s.wake)}</time>${t.day.wake}</li>${s.naps.map(([a, b], i) => `<li class="is-nap"><time>${F.timeRange(a, b)}</time>${t.day.nap(i + 1)} · ${F.dur(b - a)}</li>`).join("")}<li><time>${F.time(s.bed)}</time>${t.day.bed}</li></ol></div>`;
  }
  const KEY = `<p class="rib-key" aria-hidden="true"><span><i style="background:var(--grad)"></i>${t.key.nap}</span><span><i style="background:#fff0d6;box-shadow:inset 0 0 0 1px #e8cfa8"></i>${t.key.awake}</span><span><i style="background:#241c5c"></i>${t.key.night}</span></p>`;

  // ---------- blocks ----------
  const P = (s) => `<p>${s}</p>`;
  const list = (items) => `<ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
  const sec = (id, s, ...blocks) => `<section id="${id}">\n          <h2>${s.h2}</h2>\n          ${blocks.join("\n          ")}\n        </section>`;
  const naps = (on, off = 0) => `<div class="naps" aria-hidden="true">${"<i></i>".repeat(on)}${'<i class="off"></i>'.repeat(off)}</div>`;
  const pair = ([a, b], na, nb) => `<div class="m-pair">
            <div class="t-lav">${naps(...na)}<h3>${a.h3}</h3>${list(a.li)}</div>
            <div class="t-sky">${naps(...nb)}<h3>${b.h3}</h3>${list(b.li)}</div>
          </div>`;
  const stat = (s) => `<div class="m-stat t-peach"><div class="n">${s.n}<small>${s.unit}</small></div><p>${s.p}</p></div>`;
  const mid = {
    4: (m) => [
      sec("four-or-three", m.transition, P(m.transition.p), pair(m.transition.pair, [4], [3, 1]), P(m.transition.help)),
      sec("cycles", m.cycles, P(m.cycles.p), stat(m.cycles.stat), P(m.cycles.after)),
      sec("short-naps", m.short, P(m.short.p)),
      sec("early-waking", m.early, P(m.early.p), list(m.early.li)),
    ],
    6: (m) => [
      sec("three-to-two", m.transition, P(m.transition.p), pair(m.transition.pair, [3], [2, 1]), P(m.transition.help)),
      sec("solids", m.solids, P(m.solids.p), stat(m.solids.stat), P(m.solids.after)),
      sec("short-naps", m.short, P(m.short.p), `<div class="days">${day("6c")}</div>`, P(m.short.after)),
      sec("early-waking", m.early, P(m.early.p), list(m.early.li)),
    ],
    9: (m) => [
      sec("two-naps", m.transition, P(m.transition.p), stat(m.transition.stat), pair(m.transition.pair, [2], [1, 1])),
      sec("separation", m.separation, P(m.separation.p), list(m.separation.li), P(m.separation.after)),
      sec("short-naps", m.short, P(m.short.p), list(m.short.li)),
      sec("early-waking", m.early, P(m.early.p), list(m.early.li)),
    ],
  };

  const thumb = (cls, image) => `<div class="a-thumb${cls}">${image}</div>`;
  const card = (url, th, color, c) => `<a class="card a-card" href="${url}">${th}<div class="a-body"><span class="tag ${color}">${c.tag}</span><h3>${c.h3}</h3><p>${c.p}</p></div></a>`;
  const monthCard = (n) => card(path.posix.basename(file(n)), thumb("", img(`../../assets/sleep/sleep-schedule-${n}m.webp`, "", 1200, 630)), "lav", t.cards[`m${n}`]);
  const menuCard = (n) => card(href(`article_weekly_menu_${n}_months`), thumb("", img(`../../articles/menu_${n}_months/cover_menu_${n}_months_${loc}.webp`, "")), "peach", t.cards[`menu${n}`]);
  const related = {
    4: () => [monthCard(6), card(href("article_sleep_coach_evidence"), thumb(" night", img("../../assets/sleep/coach-icon.webp", "", 192, 192)), "mint", t.cards.evidence)],
    6: () => [monthCard(9), menuCard(6)],
    9: () => [monthCard(6), menuCard(9)],
  };

  // ---------- page ----------
  function page(n) {
    const a = AGES[n], x = t.ages[n], slug = path.posix.basename(file(n), ".html"), url = `${SITE}/${file(n)}`, cover = `${SITE}/assets/sleep/sleep-schedule-${n}m.png`;
    const r = predict(n, a.wokeAt), ex = F.timeRange(min(r.start), min(r.end)), wokeAt = clock(a.wokeAt);
    const title = t.title(n), desc = x.description, H1 = t.h1(n);
    const answer = t.answer({ n, total: t.totalSpoken, naps: a.naps, win: a.win, bed: a.bed.map(min) });
    const faq = x.faq(bedRange(n));
    const crumbs = [[t.crumbs.home, "../", `${SITE}/${loc}/`], [t.crumbs.sleep, href("sleep_hub"), SITE + routes("sleep_hub")[loc]], [months(n), null, url]];
    const jsonld = [
      { "@context": "https://schema.org", "@type": "Article", headline: plain(H1), description: desc, author: { "@type": "Organization", name: "Raffy" }, datePublished: DATE, dateModified: DATE, image: cover, mainEntityOfPage: url, inLanguage },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, , item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, ans]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(ans) } })) },
    ];
    // Same layout scripts/seo_sync.mjs leaves behind, so running it changes nothing.
    const alternates = [...LOCALES.map((l) => `<link rel="alternate" hreflang="${config.locales[l].hreflang}" href="${SITE}/${FILES[l](n)}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}/en/">`].join("\n  ");
    const og = (p, c) => `<meta property="og:${p}" content="${attr(c)}">`, tw = (p, c) => `<meta name="twitter:${p}" content="${attr(c)}">`;
    const head = `<!doctype html>
<html lang="${loc}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${attr(desc)}">
  <meta name="robots" content="index,follow,max-image-preview:large">
  <link rel="canonical" href="${url}">
  ${"\n  ".repeat(6)}${alternates}
  ${ogLocale}
  ${og("type", "article")}
  ${og("title", title)}
  ${og("description", desc)}
  ${og("url", url)}
  ${og("site_name", "Raffy")}
  ${og("image", cover)}
  ${tw("card", "summary_large_image")}
  ${tw("title", title)}
  ${tw("description", desc)}
  ${tw("image", cover)}
  ${headLinks}
  ${jsonld.map(ld).join("\n  ")}
</head>`;

    const byline = `<div class="byline"><span class="avatar">${img("../../assets/raffy-logo.png", "", 26, 26)}</span><span>${t.byline.author}</span><span class="sep"></span><span data-minutes="1">${t.byline.read(1)}</span>${upd}</div>`;
    const figCard = (cls, icon, label, value, tag) => `<div class="fig ${cls}"><dt>${svg(icon)}${label}</dt><dd>${value}</dd><dd class="t">${tag}</dd></div>`;
    const figs = `<dl class="figs">
        ${figCard("is-night", '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', t.figs.total, t.totalHours, EV)}
        ${figCard("t-mint", '<path d="M5 8h6l-6 8h6M14 5h5l-5 6h5"/>', t.figs.naps, napsRange(n), PR)}
        ${figCard("t-peach", '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>', t.figs.awake, winRange(n), PR)}
        ${figCard("t-lav", '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>', t.figs.bed, bedRange(n), RA)}
      </dl>`;
    const mnav = `<nav class="m-nav" aria-label="${attr(t.navLabel)}">${NS.map((m) => `<a href="${path.posix.basename(file(m))}"${m === n ? ' aria-current="page"' : ""}>${months(m)}</a>`).join("")}<a class="all" href="${href("article_sleep_routine")}">${t.allAges}</a></nav>`;

    const toc = ["figures", "sample-days", "next-nap", ...{ 4: ["four-or-three", "cycles"], 6: ["three-to-two", "solids"], 9: ["two-naps", "separation"] }[n], "short-naps", "early-waking", "pediatrician", "faq", "sources"];
    const tocOl = `<ol>${toc.map((i) => { assert(t.toc[i], `${loc}: toc ${i}`); return `<li><a href="#${i}">${t.toc[i]}</a></li>`; }).join("")}</ol>`;
    const row = (k, v, tag, s) => `<tr><th scope="row">${k}</th><td><b>${v}</b></td><td>${tag}<br><small>${s}</small></td></tr>`;
    const see = `<a href="#sources">${t.table.see}</a>`;
    const nap = x.next;
    const note = nap.note ? nap.note(F.dur(Math.floor(r.windowMin[1] / 5) * 5)) : "";
    const hbLi = `<li><span><span class="org">${t.sources.hbOrg}</span>${HB[n].map((k) => h.ext(k, t.sources.hb[k])).join(" · ")} <small>${t.sources.hbNote}</small></span></li>`;

    const html = `${head}
<body class="sleep m-page" data-page-key="article_sleep_schedule_${n}m" data-locale="${loc}">
  ${own(header, slug)}

  <main>
    <section class="s-hero m-hero"><div class="container">
      <ol class="crumbs">${crumbs.map(([name, to]) => `<li>${to ? `<a href="${to}">${name}</a>` : name}</li>`).join("")}</ol>
      <div class="hero-grid"><div><h1>${H1}</h1><p class="m-answer" id="in-short">${answer}</p>${byline}</div><figure class="m-cover">${img(`../../assets/sleep/sleep-schedule-${n}m.webp`, x.coverAlt, 1200, 630, 'loading="eager" fetchpriority="high"')}</figure></div>
      ${figs}${mnav}
    </div></section>

    <div class="container"><div class="article-layout">
      <nav class="toc" aria-label="${attr(t.tocTitle)}"><p class="toc-title">${t.tocTitle}</p>${tocOl}</nav>
      <article class="prose">
        <details class="toc-mobile card"><summary>${t.tocSummary(toc.length)}</summary>${tocOl}</details>

        <section id="figures">
          <h2>${t.table.h2(n)}</h2>
          <p>${t.table.p(n)}</p>
          <div class="table-scroll"><table class="menu-table m-table" style="min-width:0">
            <thead><tr><th scope="col">${t.table.at(n)}</th><th scope="col">${t.table.range}</th><th scope="col">${t.table.from}</th></tr></thead>
            <tbody>
              ${row(t.table.total, t.totalHours, EV, `${h.ext("who", t.table.who)}, ${h.ext("aasm", t.table.aasm)}`)}
              ${row(t.table.naps, napsRange(n), PR, see)}
              ${row(t.table.awake, winRange(n), PR, see)}
              ${row(t.table.bed, bedRange(n), RA, t.table.noBed)}
              ${row(t.table.wakings, t.table.normal, PR, x.night)}
            </tbody></table></div>
        </section>

        <section id="sample-days">
          <h2>${t.daysH2(n)}</h2>
          <p>${x.daysIntro}</p>
          <div class="days">${a.days.map(day).join("")}</div>
          ${KEY}
          <p style="font-size:var(--fs-sm)">${t.daysNote}</p>
        </section>

        <section id="next-nap">
          <div class="nap-teaser">
            <div class="l"><h2>${t.next.h2}</h2><p>${nap.p(wokeAt, ex)}</p>
              <div class="fake-form" aria-hidden="true"><label>${t.next.age}<span class="in">${months(n)}</span></label><label>${t.next.woke}<span class="in">${wokeAt}</span></label></div>
              <a class="btn-night" href="${href("tool_next_nap")}">${t.next.button}</a></div>
            <div class="r"><small>${t.next.example(n, wokeAt)}</small><span class="big">${ex}</span><p>${t.next.note}${note ? ` ${note}` : ""}</p></div>
          </div>
        </section>

        ${mid[n](x).join("\n\n        ")}

        <section class="coach-banner" id="coach">
          ${sky}
          <div class="cb-text"><span class="cb-pill"><span aria-hidden="true">★</span> ${t.coach.pill}</span><h2>${t.coach.h2}</h2>
            ${list(t.coach.li)}
            <div class="acts"><a class="btn-play on-night" href="${PLAY}" data-track-download="true" data-page-type="article" data-cta-location="sleep-month-coach" data-article-slug="${slug}" aria-label="${attr(t.coach.playLabel)}"><i class="gp-logo" aria-hidden="true"></i><span class="two"><small>${t.coach.playSmall}</small>Google Play</span></a><a class="txt" href="${href("product_sleep_coach")}">${t.coach.how}</a></div></div>
          <div class="cb-chat" aria-hidden="true"><div class="cb-bubble small">${t.coach.next(ex)}</div>
            <div class="cb-row"><span class="cb-avatar">${img("../../assets/sleep/coach-icon.webp", "", 192, 192)}</span><div class="cb-bubble"><b>${t.coach.week}</b><b class="ask">${t.coach.ask}</b></div></div></div>
        </section>

        <section id="pediatrician"><div class="safety"><h2>${t.safety.h2}</h2><p>${t.safety.intro}</p>
          ${list(t.safety.li)}
          <p style="margin-top:10px">${t.safety.after}</p></div></section>

        <section id="faq"><h2>${t.faqH2}</h2><div class="faq">${faq.map(([q, ans], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${ans}</p></details>`).join("")}</div></section>

        <section class="sources" id="sources"><h2>${t.sources.h2}</h2><ol>
          ${[liveSrc("who"), liveSrc("aasm"), liveSrc("aapSleep"), ...(n === 6 ? [liveSrc("penn")] : []), ...x.sources.map(newSrc), hbLi].join("\n          ")}</ol>
          <p class="checked">${t.sources.checked} ${h.own("editorial_policy", t.sources.policy)}</p></section>
      </article>
    </div>

    <section class="related"><h2>${t.relatedH2}</h2><div class="g-grid">
      ${[card(href("article_sleep_routine"), thumb(" shot", img(`../../assets/sleep/${cut(/app-sleep-[a-z]+\.webp/)}`, "", 720, 1558)), "sky", t.cards.routine), ...related[n]()].join("\n      ")}
    </div></section></div>

    ${own(cta, slug)}
  </main>

  ${footer}

  ${own(dock, slug)}
  <script src="../../script.js"></script>
  <script src="../../articles/article.js" defer></script>
  <script src="../../sleep.js" defer></script>
</body>
</html>
`;
    const minutes = minutesFor(countWords(html));
    return { html: html.replace(`<span data-minutes="1">${t.byline.read(1)}</span>`, `<span data-minutes="${minutes}">${t.byline.read(minutes)}</span>`), faq: faq.map(([q]) => q), minutes };
  }

  // ---------- checks, then write ----------
  const pages = NS.map((n) => ({ n, ...page(n) }));
  const same = (n, s) => plain(s).replaceAll(String(n), "#");
  const h2s = (p) => [...p.html.slice(p.html.indexOf('<article class="prose">'), p.html.indexOf("</article>")).matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => same(p.n, m[1]));
  for (const p of pages) {
    const others = pages.filter((o) => o !== p), name = `${loc} ${p.n}m`;
    const unique = (get) => get(p).filter((v) => others.every((o) => !get(o).includes(v))).length;
    assert(unique(h2s) >= 2, `${name}: needs 2 sections of its own`);
    assert(unique((o) => o.faq.map((q) => same(o.n, q))) >= 3, `${name}: needs 3 FAQ questions of its own`);
    assert.equal(p.html.match(/huckleberry(?!care)/gi)?.length, 1, `${name}: Huckleberry must be named once`);
    for (const bad of [/\bmk\b/, /only-[ab]\b/, /falta fuente/i, /T-0?88/i, /RWEB/i, /undefined|\[object |NaN/]) assert(!bad.test(p.html), `${name}: output contains ${bad}`);
    for (const m of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(m[1]);
    for (const m of p.html.matchAll(/<a\b[^>]*play\.google[^>]*>/g)) assert(m[0].includes("data-cta-location="), `${name}: Play link without data-cta-location`);
    fs.writeFileSync(path.join(ROOT, file(p.n)), p.html);
    console.log(file(p.n), `${p.minutes} min`);
  }
}

const wanted = process.argv.slice(2);
for (const loc of wanted.length ? wanted : LOCALES.filter((l) => fs.existsSync(path.join(DIR, `${l}.mjs`)))) {
  assert(FILES[loc], `unknown locale ${loc}`);
  await build(loc);
}
