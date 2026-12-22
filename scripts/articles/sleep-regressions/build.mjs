// Builds the sleep regression guide and its 4 age pages. Usage:
//   node scripts/articles/sleep-regressions/build.mjs [locale…]           writes the pages, then checks them
//   node scripts/articles/sleep-regressions/build.mjs --check [locale…]   checks the HTML on disk (re-run after seo_sync)
// All visible text lives in <locale>.mjs next to this file; data, URLs, slugs and markup live here.
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { predict } from "../../../tools/next-nap.js";
import { countWords, minutesFor } from "../read_time.mjs";

const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(DIR, "../../..");
const SITE = "https://www.raffyparenting.com", PLAY = "https://play.google.com/store/apps/details?id=com.gurrulabs.raffy", DATE = "2026-12-22";
const LOCALES = ["en", "es", "fr", "pt", "it", "de"], AGES = [4, 8, 12, 18], KEYS = ["guide", ...AGES];
const pages = (dir, guide, stem, unit) => ({ guide: `${dir}/${guide}.html`, ...Object.fromEntries(AGES.map((n) => [n, `${dir}/${stem.replace("#", n)}${unit}.html`])) });
const FILES = {
  en: pages("en/articles", "baby-sleep-regressions-by-age", "#-month-sleep-regression", ""),
  es: pages("es/articulos", "regresion-sueno-bebe-por-edad", "regresion-sueno-#", "-meses"),
  fr: pages("fr/articles", "regression-sommeil-bebe-par-age", "regression-sommeil-#", "-mois"),
  pt: pages("pt/artigos", "regressao-sono-bebe-por-idade", "regressao-sono-#", "-meses"),
  it: pages("it/articoli", "regressione-sonno-neonato-per-eta", "regressione-sonno-#", "-mesi"),
  de: pages("de/ratgeber", "schlafregression-baby-nach-alter", "schlafregression-#", "-monate"),
};
const PAGE_ID = (k) => (k === "guide" ? "article_sleep_regressions" : `article_sleep_regression_${k}m`);
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "seo/articles.manifest.json"), "utf8"));
const config = JSON.parse(fs.readFileSync(path.join(ROOT, "seo.config.json"), "utf8"));
const routes = (id) => { const p = manifest.pages.find((x) => x.id === id); assert(p, `manifest id ${id}`); return p.routes; };

// ---------- data ----------
const U = {
  scher: "https://doi.org/10.1111/j.1365-2214.1991.tb00699.x", crawl: "https://doi.org/10.1111/mono.12145", wein: "https://doi.org/10.1037/a0027680",
  front: "https://www.frontiersin.org/articles/10.3389/fnins.2025.1581325/full", penn: "https://pubmed.ncbi.nlm.nih.gov/30420470/", galland: "https://pubmed.ncbi.nlm.nih.gov/21784676/",
  aap: "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Getting-Your-Baby-To-Sleep.aspx",
  apnea: "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Sleep-Apnea-Detection.aspx",
  swaddle: "https://www.healthychildren.org/English/ages-stages/baby/diapers-clothing/Pages/Swaddling-Is-it-Safe.aspx",
  aapSep: "https://www.healthychildren.org/English/healthy-living/sleep/Pages/separation-anxiety-and-sleeping.aspx",
  aapToys: "https://www.healthychildren.org/English/healthy-living/sleep/Pages/bedtime-trouble.aspx",
  aap15: "https://www.healthychildren.org/English/ages-stages/Your-Childs-Checkups/Pages/Your-Checkup-Checklist-15-Months-Old.aspx",
  nhs: "https://www.nhs.uk/baby/caring-for-a-newborn/helping-your-baby-to-sleep/",
  sids: "https://www.nhs.uk/baby/caring-for-a-newborn/sudden-infant-death-syndrome-sids/",
  solids: "https://www.nhs.uk/baby/weaning-and-feeding/babys-first-solid-foods/",
  sep: "https://www.nhs.uk/baby/babys-development/behaviour/separation-anxiety/",
  teeth: "https://www.nhs.uk/baby/babys-development/teething/baby-teething-symptoms/",
  urgent: "https://www.nhs.uk/baby/health/when-to-get-urgent-medical-help-for-babies-and-children-under-5/",
  terrors: "https://www.nhs.uk/conditions/night-terrors/",
  sf: "https://www.sleepfoundation.org/baby-sleep/4-month-sleep-regression", sf18: "https://www.sleepfoundation.org/baby-sleep/18-month-sleep-regression",
  cc: "https://health.clevelandclinic.org/the-4-month-sleep-regression-what-parents-need-to-know", ccCrib: "https://health.clevelandclinic.org/from-crib-to-toddler-bed",
  upmc: "https://www.upmc.com/healthbeat/pediatrics/sleep-regression-in-babies", hl12: "https://www.healthline.com/health/baby/12-month-sleep-regression",
  hbNaps: "https://huckleberrycare.com/blog/baby-sleep-schedule-by-age-nap-and-sleep-chart", hbWin: "https://huckleberrycare.com/blog/first-year-of-sleep-expectations",
  hb43: "https://huckleberrycare.com/blog/4-to-3-nap-transition", hb32: "https://huckleberrycare.com/blog/3-to-2-nap-transition", hb21: "https://huckleberrycare.com/blog/2-to-1-nap-transition",
};
// Sources listed per page; the build fails if the text links one that is not listed.
const SOURCES = {
  guide: ["scher", "crawl", "wein", "front", "penn", "aap", "nhs", "sep", "teeth", "aapToys", "sids", "apnea", "urgent", "sf", "sf18", "cc", "upmc", "hl12"],
  4: ["aap", "cc", "sf", "front", "solids", "swaddle", "upmc", "sids", "apnea", "urgent"],
  8: ["scher", "crawl", "wein", "sep", "aapSep", "upmc", "sids", "apnea", "urgent"],
  12: ["scher", "upmc", "hl12", "teeth", "sids", "apnea", "urgent"],
  18: ["sep", "aap15", "sf18", "wein", "galland", "upmc", "ccCrib", "terrors", "sids", "apnea", "urgent"],
};
const HB = { guide: ["hbNaps", "hbWin", "hb43", "hb32", "hb21"], 4: ["hbNaps", "hbWin", "hb43"], 8: ["hbNaps", "hbWin", "hb32"], 12: ["hbNaps", "hbWin", "hb21"], 18: ["hbNaps", "hbWin", "hb21"] };
const TINT = { 4: "t-peach", 8: "t-mint", 12: "t-sky", 18: "t-lav" };
const AGE_TAG = { 4: "pr", 8: "ev", 12: "pr", 18: "pr" };
const BADGE = { 4: "4", 8: "8–10", 12: "12", 18: "18" };
// next-nap example: wake time used on the 4 and 12 month pages
const WOKE = { 4: "9:30", 12: "10:30" };
// what weighs at each age (4, 8–10, 12, 18): 2 = main, 1 = also, 0 = no. Rows are named in the locale file.
const MATRIX = [[2, 0, 0, 0], [0, 2, 1, 0], [0, 2, 0, 2], [1, 1, 2, 1], [0, 0, 0, 2]];
const CHART = [[3, 46], [6, 39], [9, 58], [12, 55]];
const CAUSE_MAIN = { 4: [1, 0, 0], 8: [1, 1, 0], 12: [1, 0, 0], 18: [1, 1, 0] };
const OWN_ID = { 4: "naps", 8: "when", 12: "one-nap", 18: "crib" };
const SCHEDULE = { 4: "article_sleep_schedule_4m", 8: "article_sleep_schedule_9m" };

const min = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = { clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'), moon: svg('<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/>') };
const GO_ICON = { 4: "clock", 8: "moon", 12: "clock", 18: "moon" };
const attr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
const plain = (s) => s.replace(/<[^>]+>/g, "").replace(/[^\S\u00a0]+/g, " ").trim();
const unattr = (s) => s.replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const img = (src, alt, w, h, extra = 'loading="lazy"') => `<img src="${src}" alt="${attr(alt)}"${w ? ` width="${w}" height="${h}"` : ""} decoding="async" ${extra}>`;
// publisher goes on one line after author, the way seo_sync.mjs rewrites it.
const ld = (o) => `<script type="application/ld+json">\n${JSON.stringify(o, null, 2).replace(/("author": \{[^}]*\},\n)/, '$1    "publisher": {"@type": "Organization", "name": "Raffy"},\n')}\n  </script>`;
const ul = (l) => `<ul>${l.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const locales = () => LOCALES.filter((l) => fs.existsSync(path.join(DIR, `${l}.mjs`)));

async function load(loc) {
  const base = `/${path.posix.dirname(FILES[loc].guide)}`;
  const rel = (route) => path.posix.relative(base, route) + (route.endsWith("/") ? "/" : "");
  const href = (id) => rel(routes(id)[loc]);
  const file = (k) => path.posix.basename(FILES[loc][k]);
  const h = {
    own: (id, label) => `<a href="${href(id)}">${label}</a>`,
    page: (k, label, anchor) => `<a href="${file(k)}${anchor ? `#${anchor}` : ""}">${label}</a>`,
    here: (anchor, label) => `<a href="#${anchor}">${label}</a>`,
    ext: (key, label) => { assert(U[key], key); return `<a href="${U[key]}" target="_blank" rel="noopener">${label}</a>`; },
    ev: (label) => `<span class="tag-ev">${label}</span>`,
    pr: (label) => `<span class="tag-pr">${label}</span>`,
  };
  const t = (await import(`./${loc}.mjs`)).default(h);
  return { t, h, href, file };
}

async function build(loc) {
  const { t, h, href, file } = await load(loc), u = t.ui;
  const EV = h.ev(t.tags.ev), PR = h.pr(t.tags.pr), RA = h.pr(t.tags.raffy), TAG = { ev: EV, pr: PR };

  // ---------- pieces taken from the locale's live evidence page ----------
  const liveRoute = routes("article_sleep_coach_evidence")[loc], liveSlug = path.posix.basename(liveRoute, ".html");
  const live = fs.readFileSync(path.join(ROOT, liveRoute), "utf8");
  const cut = (re) => { const m = live.match(re); assert(m, `${loc}: ${re}`); return m[0]; };
  const headLinks = cut(/<link rel="preconnect"[\s\S]*?href="\.\.\/\.\.\/sleep\.css">/);
  const header = cut(/<header class="site-header">[\s\S]*?<\/header>/), footer = cut(/<footer[\s\S]*?<\/footer>/), dock = cut(/<aside class="s-dock"[\s\S]*?<\/aside>/);
  const cta = cut(/<section class="container" id="cta"[\s\S]*?<\/section>/).replace("sleep-evidence-bottom", "sleep-evidence-closing");
  const sky = cut(/<div class="cb-sky"[\s\S]*?<\/div>/), upd = cut(/<span class="upd">[\s\S]*?<\/span>/).replace(/<time[\s\S]*<\/time>/, `<time datetime="${DATE}">${t.updated}</time>`);
  const ogLocale = cut(/<meta property="og:locale" content="[^"]+">/), inLanguage = cut(/"inLanguage": "[^"]+"/).split('"')[3];
  const ext = cut(/<svg[^>]*><path d="M14 4h6v6[\s\S]*?<\/svg>/);
  const appImg = (name) => `../../assets/sleep/${name}-${fs.existsSync(path.join(ROOT, `assets/sleep/${name}-${loc}.webp`)) ? loc : "en"}.webp`;

  // ---------- shared blocks ----------
  const label = (n) => t.ageLabel(BADGE[n]);
  const cover = (k) => `assets/sleep/sleep-regression-${k === "guide" ? "guide" : `${k}m`}`;
  const play = (spot) => `<a class="btn-play on-night" href="${PLAY}" data-track-download="true" data-page-type="article" data-cta-location="sleep-regressions-${spot}" data-article-slug="SLUG" aria-label="${attr(u.playLabel)}"><i class="gp-logo" aria-hidden="true"></i><span class="two"><small>${u.playSmall}</small>Google Play</span></a>`;
  const free = `<p class="r-free">${u.free(h.own("product_sleep_coach", u.freeCoach))}</p>`;
  const badge = (n) => `<span class="r-badge${BADGE[n].length > 2 ? " w" : ""}" aria-hidden="true"><b>${BADGE[n]}</b><small>${t.monthsUnit}</small></span>`;
  const byline = (min) => `<div class="byline"><span class="avatar">${img("../../assets/raffy-logo.png", "", 26, 26)}</span><span>${u.author}</span><span class="sep"></span><span data-minutes="${min}">${u.read(min)}</span>${upd}</div>`;
  const matrix = (cur) => `<table class="r-mx"><thead><tr><th scope="col">${t.matrix.head}</th>${AGES.map((n) => `<th scope="col"${n === cur ? ' class="on"' : ""}>${BADGE[n]}<small>${t.monthsUnit}</small></th>`).join("")}</tr></thead><tbody>${MATRIX.map((v, r) => `<tr><th scope="row">${t.matrix.rows[r]}</th>${v.map((x, i) => `<td${AGES[i] === cur ? ' class="on"' : ""}><i class="d${x}" role="img" aria-label="${attr(t.matrix.levels[x])}"></i></td>`).join("")}</tr>`).join("")}</tbody></table>
        <p class="r-key"><span><i class="d2"></i>${t.matrix.levels[2]}</span><span><i class="d1"></i>${t.matrix.levels[1]}</span><span>${t.matrix.note}</span></p>`;
  const table = (heads, rows) => `<div class="table-scroll r-stack"><table class="menu-table m-table r-table" style="min-width:0"><thead><tr>${heads.map((x) => `<th scope="col">${x}</th>`).join("")}</tr></thead><tbody>${rows.map(([first, ...c]) => `<tr><th scope="row">${first}</th>${c.map((x, i) => `<td data-l="${attr(heads[i + 1])}">${x}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const coachBlock = (head, rows) => `<section class="coach-banner" id="coach">
          ${sky}
          <div class="cb-text"><span class="cb-pill"><span aria-hidden="true">★</span> ${t.coach.pill}</span><h2>${head}</h2>
            <ul class="r-coach">${rows.map(([q, r]) => `<li><b>${q}</b>${r}</li>`).join("")}</ul>
            <div class="acts">${play("coach")}<a class="txt" href="${href("product_sleep_coach")}">${t.coach.how}</a></div>
            <p style="color:#e7e3ff;font-size:var(--fs-sm);margin-top:14px">${t.coach.note}</p></div>
          <div class="cb-chat" aria-hidden="true"><div class="cb-bubble small">${t.coach.next}</div>
            <div class="cb-row"><span class="cb-avatar">${img("../../assets/sleep/coach-icon.webp", "", 192, 192)}</span><div class="cb-bubble"><b>${t.coach.week}</b><b class="ask">${t.coach.ask}</b></div></div></div>
        </section>`;
  const ped = (extra) => `<section id="pediatrician"><div class="safety"><h2>${t.safety.h2}</h2><p>${t.safety.intro}</p>
          ${ul(t.safety.li)}
          <p style="margin-top:10px">${extra ? `${extra} ` : ""}${t.safety.after}</p></div></section>`;
  const faqBlock = (faq) => `<section id="faq"><h2>${u.faqH2}</h2><div class="faq">${faq.map(([q, a], i) => `<details${i ? "" : " open"}><summary>${q}</summary><p>${a}</p></details>`).join("")}</div></section>`;
  const sources = (k) => {
    const li = SOURCES[k].map((key) => { const s = t.src[key]; assert(s, `${loc}: src ${key}`); const [org, title, note] = s; return `<li><span><span class="org">${org}</span>${h.ext(key, `${title}${ext}`)} <small>${note}</small></span></li>`; });
    li.push(`<li><span><span class="org">${t.hb.org}</span>${HB[k].map((x) => h.ext(x, t.hb.links[x])).join(" · ")} <small>${t.hb.note}</small></span></li>`);
    return `<section class="sources" id="sources"><h2>${u.sourcesH2}</h2><ol>
          ${li.join("\n          ")}</ol>
          <p class="checked">${u.checked} ${h.own("editorial_policy", u.policy)}</p></section>`;
  };
  const card = (url, thumb, color, c) => `<a class="card a-card" href="${url}">${thumb}<div class="a-body"><span class="tag ${color}">${c.tag}</span><h3>${c.h3}</h3><p>${c.p}</p></div></a>`;
  const thumb = (cls, image) => `<div class="a-thumb${cls}">${image}</div>`;
  const CARD = {
    guide: () => card(file("guide"), thumb("", img(`../../${cover("guide")}.webp`, "", 1200, 630)), "lav", t.cards.guide),
    routine: () => card(href("article_sleep_routine"), thumb(" shot", img(appImg("app-sleep"), "", 720, 1558)), "sky", t.cards.routine),
    shifts: () => card(href("article_night_shifts"), thumb("", img("../../articles/images/turnos-noche-bebe.webp", "")), "sky", t.cards.shifts),
    evidence: () => card(href("article_sleep_coach_evidence"), thumb(" night", img("../../assets/sleep/coach-icon.webp", "", 192, 192)), "mint", t.cards.evidence),
  };

  // ---------- page shell ----------
  function shell(k, { title, desc, h1, faq, crumbs, toc, hero, body, related, coachSpot, ctaCopy }) {
    const slug = file(k).replace(".html", ""), url = `${SITE}/${FILES[loc][k]}`, image = `${SITE}/${cover(k)}.png`;
    const jsonld = [
      { "@context": "https://schema.org", "@type": "Article", headline: plain(h1), description: desc, author: { "@type": "Organization", name: "Raffy" }, datePublished: DATE, dateModified: DATE, image, mainEntityOfPage: url, inLanguage },
      { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, , item], i) => ({ "@type": "ListItem", position: i + 1, name, item: item || url })) },
      { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } })) },
    ];
    // Same layout scripts/seo_sync.mjs leaves behind.
    const alternates = [...locales().map((l) => `<link rel="alternate" hreflang="${config.locales[l].hreflang}" href="${SITE}/${FILES[l][k]}">`), `<link rel="alternate" hreflang="x-default" href="${SITE}/en/">`].join("\n  ");
    const og = (p, c) => `<meta property="og:${p}" content="${attr(c)}">`, tw = (p, c) => `<meta name="twitter:${p}" content="${attr(c)}">`;
    const tocOl = `<ol>${toc.map(([id, text]) => `<li><a href="#${id}">${text}</a></li>`).join("")}</ol>`;
    const own = (s) => s.replaceAll("sleep-evidence-", `sleep-regressions-${k === "guide" ? "" : `${k}m-`}`).replaceAll(`data-article-slug="${liveSlug}"`, `data-article-slug="${slug}"`);
    let html = `<!doctype html>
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
  ${og("image", image)}
  ${tw("card", "summary_large_image")}
  ${tw("title", title)}
  ${tw("description", desc)}
  ${tw("image", image)}
  ${headLinks}
  ${jsonld.map(ld).join("\n  ")}
</head>
<body class="sleep m-page" data-page-key="${PAGE_ID(k)}" data-locale="${loc}">
  ${own(header)}

  <main>
    <section class="s-hero m-hero"><div class="container">
      <ol class="crumbs">${crumbs.map(([name, to]) => `<li>${to ? `<a href="${to}">${name}</a>` : name}</li>`).join("")}</ol>
      ${hero}
    </div></section>

    <div class="container"><div class="article-layout">
      <nav class="toc" aria-label="${attr(u.tocTitle)}"><p class="toc-title">${u.tocTitle}</p>${tocOl}</nav>
      <article class="prose">
        <details class="toc-mobile card"><summary>${u.tocSummary(toc.length)}</summary>${tocOl}</details>

        ${body}

        ${sources(k)}
      </article>
    </div>

    <section class="related"><h2>${u.relatedH2}</h2><div class="g-grid">
      ${related.map((c) => CARD[c]()).join("\n      ")}
    </div></section></div>

    ${own(cta).replace(/<h2>[\s\S]*?<\/p>/, `<h2>${ctaCopy[0]}</h2>\n          <p>${ctaCopy[1]}</p>`)}
  </main>

  ${footer}

  ${own(dock)}
  <script src="../../script.js"></script>
  <script src="../../articles/article.js" defer></script>
  <script src="../../sleep.js" defer></script>
</body>
</html>
`;
    html = html.replace(/sleep-regressions-(hero|tonight|coach)"/g, `sleep-regressions-${k === "guide" ? "" : `${k}m-`}$1"`).replaceAll('data-article-slug="SLUG"', `data-article-slug="${slug}"`);
    const minutes = minutesFor(countWords(html));
    html = html.replace(`<span data-minutes="1">${u.read(1)}</span>`, `<span data-minutes="${minutes}">${u.read(minutes)}</span>`);
    // every outside link in the text must be in the source list
    for (const [, link] of html.slice(html.indexOf('<article class="prose">'), html.indexOf('<section class="sources"')).matchAll(/href="(https:\/\/[^"]+)"/g)) {
      const key = Object.keys(U).find((x) => U[x] === link);
      if (key) assert(SOURCES[k].includes(key), `${loc} ${k}: ${key} linked but not listed in sources`);
    }
    fs.writeFileSync(path.join(ROOT, FILES[loc][k]), html);
    console.log(FILES[loc][k], `${minutes} min`);
  }

  const crumbs = [[t.crumbs.home, "../", `${SITE}/${loc}/`], [t.crumbs.sleep, href("sleep_hub"), SITE + routes("sleep_hub")[loc]]];
  const coverFig = (k, alt) => `<figure class="m-cover">${img(`../../${cover(k)}.webp`, alt, 1200, 630, 'loading="eager" fetchpriority="high"')}</figure>`;
  const acts = `<div class="r-acts"><a class="btn-night" href="#tonight">${u.tonightButton}</a>${play("hero")}</div>${free}`;
  const log = (l, shot, alt) => `<section class="r-log"><div><h3>${l[0]}</h3><p>${l[1]}</p>${play("tonight")}</div><div class="cut"><div class="sphone">${img(appImg(shot), alt, 720, 1558)}</div></div></section>`;

  // ---------- guide ----------
  const g = t.guide;
  const ageSection = (n) => { const a = t.ages[n]; return `<section id="age-${n}" class="r-age">${badge(n)}<div><h2>${a.name}</h2><p>${a.lead}</p>
          <p class="r-why"><b>${u.why}</b> ${a.whyShort}</p>
          <a class="btn-ghost" href="${file(n)}">${u.ageButton(label(n))}</a></div></section>`; };
  shell("guide", {
    title: g.title, desc: g.desc, h1: g.h1, faq: g.faq, related: ["routine", "shifts", "evidence"], ctaCopy: g.cta,
    crumbs: [...crumbs, [t.crumbs.guide]],
    toc: [...["tonight", "how-long", "week", "something-else", "by-age", "all-of-them"].map((i) => [i, g.toc[i]]), ...AGES.map((n) => [`age-${n}`, label(n)]), ...["studies", "coach", "pediatrician", "faq", "sources"].map((i) => [i, g.toc[i]])],
    hero: `<div class="hero-grid"><div><h1>${g.h1}</h1>
        <p class="m-answer" id="in-short">${g.answer}</p>
        ${acts}${byline(1)}</div>
        ${coverFig("guide", g.coverAlt)}</div>
      <ul class="r-ages">${AGES.map((n) => `<li><a class="${TINT[n]}" href="${file(n)}"><b>${label(n)}</b><span>${t.ages[n].short}</span>${TAG[AGE_TAG[n]]}<span class="go">${u.ageGo}</span></a></li>`).join("")}</ul>`,
    body: `<section id="tonight"><div class="r-night"><div class="cb-sky" aria-hidden="true"><i class="tw sp" style="--x:95%;--y:8%;--s:15px;--p:4s;--d:-.2s"></i><i class="tw" style="--x:88%;--y:5%;--s:4px;--p:3s;--d:0s"></i><i class="tw" style="--x:91%;--y:14%;--s:3px;--p:5s;--d:-2s"></i><i class="tw" style="--x:97%;--y:18%;--s:3px;--p:2.4s;--d:-.7s"></i></div>
          <h2>${g.tonight.h2}</h2><p>${g.tonight.p}</p>
          <ol>${g.tonight.steps.map(([b, x]) => `<li><span><b>${b}</b>${x}</span></li>`).join("")}</ol></div>
        </section>

        ${log(g.log, "app-coach-report", t.alt.report)}

        <section id="how-long"><h2>${g.long.h2}</h2>
          <p>${g.long.p}</p>
          ${table(g.long.heads, g.long.rows)}</section>

        <section id="week"><h2>${g.week.h2}</h2>
          <p>${g.week.p}</p>
          <ol class="r-week">${g.week.days.map(([d, b, x], i) => `<li class="${["t-lav", "t-sky", "t-mint"][i]}"><span class="d">${d}</span><b>${b}</b>${x}</li>`).join("")}</ol>
        </section>

        <section id="something-else"><h2>${g.other.h2}</h2>
          <p>${g.other.p}</p>
          ${table(g.other.heads, g.other.rows)}</section>

        <section id="by-age"><h2>${g.byAge.h2}</h2>
          <p>${g.byAge.p}</p>${matrix()}</section>

        <section id="all-of-them"><h2>${g.all.h2}</h2>
          <p>${g.all.p}</p>
          <div class="r-who">${g.all.who.map(([b, x], i) => `<div class="${["t-mint", "t-sky", "t-lav"][i]}"><b>${b}</b>${x}</div>`).join("")}</div>
          <p>${g.all.after}</p></section>

        ${AGES.map(ageSection).join("\n        ")}

        <section id="studies"><h2>${g.studies.h2}</h2>
          <p>${g.studies.p}</p>
          <figure class="r-chart"><figcaption><b>${g.studies.chartTitle}</b>${g.studies.chartSub}</figcaption>
            <div class="r-bars">${CHART.map(([, v]) => `<div>${t.percent(v)}<i style="--v:${v}" aria-hidden="true"></i></div>`).join("")}</div><div class="r-x">${CHART.map(([m]) => `<span>${t.ageLabel(m)}</span>`).join("")}</div>
            <p class="foot">${g.studies.foot}</p></figure>
          <p>${g.studies.after}</p>
        </section>

        ${coachBlock(g.coach.h2, g.coach.rows)}

        ${ped()}

        ${faqBlock(g.faq)}`,
  });

  // ---------- age pages ----------
  const SHOT = { 4: ["app-coach-report", "report"], 8: ["app-coach-guide", "guide"], 12: ["app-coach-result", "result"], 18: ["app-coach", "plan"] };
  for (const n of AGES) {
    const a = t.ages[n], name = label(n), others = AGES.filter((x) => x !== n);
    const ex = WOKE[n] && (() => { const r = predict(n, WOKE[n]); return t.fmt.timeRange(min(r.start), min(r.end)); })();
    const goText = typeof a.go === "function" ? a.go(t.fmt.time(min(WOKE[n])), ex) : a.go;
    const tagOf = { ev: EV, pr: PR, raffy: RA };
    const four = `<div class="r-four">${["t-lav", "t-mint", "t-butter", "t-peach"].map((c, i) => `<div class="${c}"><h3>${u.four[i]}</h3>${ul(a.four[i])}</div>`).join("")}</div>
          <p class="r-go">${ICON[GO_ICON[n]]}<span>${goText}</span></p>`;
    const pair = `<div class="m-pair">${a.own.pair.map(([head, items], i) => `<div class="${{ 4: ["t-peach", "t-sky"], 8: ["t-mint", "t-lav"], 12: ["t-sky", "t-mint"], 18: ["t-lav", "t-peach"] }[n][i]}"><h3>${head}</h3>${ul(items)}</div>`).join("")}</div>`;
    shell(n, {
      title: a.title, desc: a.desc, h1: a.h1, faq: a.faq, related: ["guide", "routine", "shifts"], ctaCopy: a.cta,
      crumbs: [...crumbs, [t.crumbs.guide, file("guide"), `${SITE}/${FILES[loc].guide}`], [name]],
      toc: ["tonight", "how-long", "causes", "normal", "what-to-try", "differences", "will-they", OWN_ID[n], "coach", "pediatrician", "faq", "sources"].map((i) => [i, i === OWN_ID[n] ? a.own.toc : u.toc[i]]),
      hero: `<div class="hero-grid"><div><h1>${a.h1}</h1>
        <p class="m-answer" id="in-short">${a.answer}</p>
        ${acts}${byline(1)}</div>
        ${coverFig(n, a.coverAlt)}</div>
      <nav class="m-nav" aria-label="${attr(u.navLabel)}">${AGES.map((x) => `<a href="${file(x)}"${x === n ? ' aria-current="page"' : ""}>${label(x)}</a>`).join("")}<a class="all" href="${file("guide")}">${u.fullGuide}</a></nav>`,
      body: `<section id="tonight"><div class="r-night"><h2>${u.tonightH2(name)}</h2><p>${u.tonightIntro}</p>
          <ol>${a.tonight.map(([b, x]) => `<li><span><b>${b}</b>${x}</span></li>`).join("")}</ol><p class="more">${h.page("guide", u.weekPlan, "week")}</p></div></section>

        ${log(a.log, SHOT[n][0], t.alt[SHOT[n][1]])}

        <section id="how-long"><h2>${a.longH2}</h2><p>${a.long}</p></section>

        <section id="causes"><h2>${a.causesH2}</h2><ol class="r-cause">${a.causes.map(([head, x], i) => `<li class="${CAUSE_MAIN[n][i] ? "main" : ""}"><span class="k">${CAUSE_MAIN[n][i] ? u.main : n < 12 && i === a.causes.length - 1 ? u.sometimes : u.also}</span><h3>${head}</h3><p>${x}</p></li>`).join("")}</ol></section>

        <section id="normal"><h2>${a.normalH2}</h2><p>${u.normalIntro}</p><dl class="r-norm">${a.normal.map(([key, v, tag]) => `<div><dt>${key}</dt><dd>${v}</dd>${tagOf[tag]}</div>`).join("")}</dl><p class="r-src">${u.normalSources}${SCHEDULE[n] ? ` ${a.schedule(href(SCHEDULE[n]))}` : ""}</p></section>

        <section id="what-to-try"><h2>${a.tryH2}</h2>${four}<p>${u.otherCheck}</p></section>

        <section id="differences"><h2>${u.differencesH2}</h2>${matrix(n)}
          <ul class="r-vs">${others.map((x) => `<li>${badge(x)}<div><h3><a href="${file(x)}">${u.versus(label(x))}</a></h3><p>${a.vs[x]}</p></div></li>`).join("")}</ul></section>

        <section id="will-they"><h2>${u.willTheyH2}</h2><p>${a.who}</p></section>

        <section id="${OWN_ID[n]}"><h2>${a.own.h2}</h2><p>${a.own.intro}</p>${pair}<p>${a.own.after}</p></section>

        ${coachBlock(a.coach.h2, a.coach.rows)}

        ${ped(a.safetyExtra)}

        ${faqBlock(a.faq)}`,
    });
  }
}

// ---------- checks on the files on disk ----------
async function check(loc) {
  const { t, file, href } = await load(loc);
  const seen = { title: [], desc: [], question: [] };
  const coach = path.posix.basename(href("product_sleep_coach")), calc = path.posix.basename(href("tool_next_nap"));
  const unique = (kind, v, name) => { assert(!seen[kind].includes(v), `${name}: repeated ${kind} "${v}"`); seen[kind].push(v); };
  for (const k of KEYS) {
    const name = `${loc} ${k}`, c = fs.readFileSync(path.join(ROOT, FILES[loc][k]), "utf8");
    const title = unattr(c.match(/<title>([\s\S]*?)<\/title>/)[1]), desc = unattr(c.match(/<meta name="description" content="([^"]*)"/)[1]);
    const h1 = plain(c.match(/<h1>[\s\S]*?<\/h1>/)[0]), first = plain(c.match(/id="in-short">([\s\S]*?)<\/p>/)[1]).split(/(?<=[.?!])\s/)[0];
    assert(title.length <= 60, `${name}: title ${title.length} chars`);
    assert(desc.length >= 120 && desc.length <= 155, `${name}: description ${desc.length} chars`);
    unique("title", title, name); unique("desc", desc, name);
    for (const s of [title, h1, first]) {
      assert(t.checks.term.test(s), `${name}: term missing in "${s}"`);
      if (k !== "guide") assert(new RegExp(`(?<!\\d)${k}(?!\\d)`).test(s), `${name}: age missing in "${s}"`);
    }
    const section = (id) => c.indexOf(`<section id="${id}"`);
    assert(section("tonight") > 0 && section("tonight") < section("how-long"), `${name}: tonight goes before how long`);
    assert(t.checks.howLong.test(plain(c.slice(section("how-long")).match(/<h2>[\s\S]*?<\/h2>/)[0])), `${name}: "how long" H2`);
    const spots = [...c.matchAll(/data-cta-location="([^"]+)"/g)].map((m) => m[1]), prefix = `sleep-regressions-${k === "guide" ? "" : `${k}m-`}`;
    assert.deepEqual([...new Set(spots)].sort(), ["closing", "coach", "dock", "header", "hero", "tonight"].map((s) => prefix + s), `${name}: Play spots`);
    for (const m of c.matchAll(/<a\b[^>]*play\.google[^>]*>/g)) assert(m[0].includes("data-cta-location="), `${name}: Play link without data-cta-location`);
    const main = c.slice(c.indexOf("<main>"), c.indexOf("</main>")), links = (f) => [...main.matchAll(/href="([^"#]*)(#[^"]*)?"/g)].filter((m) => path.posix.basename(m[1]) === f).length;
    assert(links(coach) >= 3, `${name}: needs 3 links to the coach page, has ${links(coach)}`);
    assert(links(calc) >= 1, `${name}: needs a calculator link`);
    for (const other of k === "guide" ? AGES : ["guide"]) assert(links(file(other)) >= 1, `${name}: no link to ${other}`);
    const data = [...c.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    const faq = data.find((x) => x["@type"] === "FAQPage");
    assert(data.length >= 3 && faq, `${name}: JSON-LD`);
    for (const q of faq.mainEntity) unique("question", q.name, name);
    for (const m of c.matchAll(/href="([^"#:]*)#([^"]+)"/g)) {
      const target = m[1] ? fs.readFileSync(path.join(ROOT, path.dirname(FILES[loc][k]), m[1]), "utf8") : c;
      assert(target.includes(`id="${m[2]}"`), `${name}: missing anchor ${m[1]}#${m[2]}`);
    }
    for (const bad of [/class="(?:[^"]* )?mk[ "]/, /T-0?89/i, /RWEB/i, /Maqueta/i, /undefined|\[object |NaN|\$\{/]) assert(!bad.test(c), `${name}: output contains ${bad}`);
    const outside = main.replace(/<section class="sources"[\s\S]*?<\/section>/, "");
    assert(!/huckleberry(?![\w-]*\.html)/i.test(outside), `${name}: Huckleberry outside sources`);
    assert.equal(main.match(/huckleberry(?!care|[\w-]*\.html)/gi)?.length, 1, `${name}: Huckleberry must be named once`);
  }
  console.log(`check ${loc}: ${KEYS.length} pages ok`);
}

const args = process.argv.slice(2), onlyCheck = args.includes("--check"), wanted = args.filter((x) => x !== "--check");
for (const loc of wanted.length ? wanted : locales()) {
  assert(FILES[loc], `unknown locale ${loc}`);
  if (!onlyCheck) await build(loc);
  await check(loc);
}
