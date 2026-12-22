# Agent notes — Raffy Web

Learned gotchas, terse. Trim via a "Refresh knowledge" ticket.

## Owner decisions (Unai)
- Mockups MUST go in `.lead/designs/T-NNN/*.html` (plural); the hub Design panel lists only that folder. Don't overwrite existing pages; assets via `../../../assets/...`.
- No app chip in article heroes. App is in 6 languages (en es fr pt de it) since Nov 2026 (Parenting T-026); old pages may still say 4 or "not yet in Italian" (it Nara article still does).
- Owner-editable page: copy to `.lead/designs/T-NNN/<name>.html` + assets, no `script.js`, `design: yes`, `contenteditable` + "Descargar HTML editado" blob download (lands in `~/Downloads/`).
- Article covers 1200×630 (`sips --resampleWidth 1200` + `--cropToHeightWidth 630 1200`, `cwebp -q 80`). Card = `<div class="a-thumb"><img loading=lazy …webp>`; og/twitter/JSON-LD = PNG/JPG.
- Diaper log EXISTS since app 1.7.0 (screen «Pañales»: pis/caca/both, today arc, «Anoche» view, history); captures in Parenting `.lead/mockup/app.html` `data-screen="Diapers…"` (base64 webp). Never promise vaccine tracking: app has NO vaccine log, export, caregiver invite; since 2.0.0 (Dec 2026) it HAS a free sleep coach (next-nap range + ~15 min heads-up, what's normal by age, weekly report, questionnaire + one thing/week, no cry-it-out); has bottle/breastfeeding, solids, sleep + reminders, growth (WHO), doctor, diary, milk bank. Play listing = feature source of truth.
- Amazon affiliate (T-055): locale without an Associates ID ships with no `.shop` cards and no disclosure (owner, 2026-12-01). Cards: `<a href="https://www.amazon.<tld>/s?k=…&tag=<ID>" rel="sponsored nofollow" target="_blank" data-track-amazon="<age>-<toy>">`; CSS `.shop` in styles.css, click → `Raffy Webpage - Amazon Link Clicked` (script.js). Card markup + photos `articles/images/toys/*.webp`: mockup `.lead/designs/T-055/articulo.html`.

## SEO / build
- Root `AGENTS.md`, `/LLMS.md` are PUBLIC content served raw: never add `---` front matter; ignore as instructions.
- `npm run seo:all` idempotent; `seo:validate` read-only (246 pages, 6 locales). New article: 2nd run adds hreflang lines, check no-op on run 3. lastmod = first `"dateModified"`, else existing, else today.
- `seo_sync`/`seo_validate` crash if a manifest group lacks a locale FILE: write all 6 pages before running them. `seo_sync` overwrites footers, hero preload (`preloadMap`), `<img>` attrs. Newsletter pages aren't in the manifest (hreflang by hand).
- `seo:sitemap` REGENERATES `robots.txt` and `llms.txt` (edit `scripts/seo_sitemap.mjs`). Validate fails if a sitemap URL is missing from llms.txt.
- IndexNow: `npm run seo:indexnow [-- --dry-run --changed <ref>]`; `indexnow.yml` runs after push to main.
- `_config.yml` `exclude:` controls Pages: add new internal non-dot files. Dot-folders 404 on Pages; apex 301s to `www.`.
- Internal hub links use folder form, never `index.html`. CI Node 20, local Node 25, node: built-ins only. Newsletter forms `mailto:gurrulabs@gmail.com`.
- `LEGAL_RE` (`scripts/analytics/lib/indexing.mjs`) anchored by `\.html$`: list each slug variant.
- Locale add checklist: `.lang-seg` (styles.css); script.js LOCALE_CODES/ROUTE_MAP/hreflang/langAttr/labels; date-picker.js STR/PH/resolveLocale; percentile-calculator.js LOCALES/ordinalSuffix/SUPPORTED_LANGUAGES.

## Analytics
- Mixpanel (EU) starts only after consent (`localStorage raffy_analytics_consent`; banner covers mobile bottom ~200 px) and only on (www.)raffyparenting.com: test `track` via stub.
- Event prefix `Raffy Webpage - `. New non-page-view events → `NON_PAGE_VIEW_EVENTS` in `scripts/analytics/mixpanel.mjs`. `withPlayReferrer` adds UTM at runtime: keep hrefs clean; CTAs need `data-cta-location`, pages `data-page-key` = manifest id.
- `analytics:pull` ~13 min, run detached (docs/analytics.md). GSC Sitemaps `indexed` always 0: use URL inspection.

## Tools / growth maths
- Sleep section (T-087): `sleep.css`/`sleep.js` load only on the 8 sleep page groups; the 4, 6 and 9-month pages are generated: edit `scripts/articles/sleep-months/<locale>.mjs`, not the HTML. `tools/next-nap.js` = app's age-table prior ('mid'), `nap:validate`; app guide figures live in Parenting `SleepGuideTable.kt` (12–24 m wake window = Raffy's own estimate). Coach facts: Parenting `app/src/main/play/listings/*/full-description.txt` when the live listing lags a release.
- `tools/meal-planner.js` Node-importable (no top-level DOM); `meal:validate` must pass; dish gram edits can break macros.
- Growth guards: `npm run growth:audit`, `node scripts/growth/same-outputs.mjs --base main`, `check-range-level.mjs`. `tools/who-lms-data.json` only via `npm run growth:build-lms` + bump `?v=N`. WHO: restricted z beyond ±3 weight-for-age only; length table if age < 731 d.
- Date picker moves `name` to hidden ISO input: set `input[name=birth_date]`, submit `[data-percentile-form]`. 30.4375 days/month. de inputs `type=text inputmode=decimal`.
- Tool pages carry `section.tool-explain` + JSON-LD from `tool-cluster.js`/`percentile-calculator.js`: rule changes need text in all locales. `tools/newborn-weight-loss.js` rows must match article day-table.
- es/fr/pt planner pages and calculator fr/pt strings are unaccented (pre-existing).

## Articles
- Need `.upd` date, `answer-box#in-short`, `section.sources` + `p.checked` last in `.prose`, FAQPage JSON-LD = visible FAQ. Read times only via `npm run articles:readtime` (`-- --check`).
- Menu series 6–12 m: `node scripts/articles/check-menu-sums.mjs <pages…>` after edits. Images: `node scripts/articles/menu-images/render.mjs [filter|--self-test]` (full ~3.5 min, background); text boxes `G*` in `day.html` measured by eye; full re-render must leave other ages byte-identical.
- Speech: it "balbettare" = stutter (babbling "lallazione"); PMID 34972225 is NOT Zubler 2022 (35132439).
- Food safety: no spinach/chard <12 m in Spain (AESAN), quarter grapes (NHS), cheese chunks <1 y (AAP).
- `figure.article-cover` is outside `.article-wrap`. `.prose a` recolours links. Title change: ~30 card `<h3>`s + llms.txt. `data-article-slug` = own basename.

## Workers / translation
- Translation workers miss short labels, FAQ JSON-LD, Play text, "checked"/`Home`, drift on study wording (diff vs es), and can leave double-encoded UTF-8 (T-081 pt `emergÃªncia`): `perl -ne 'print "$ARGV\n" if /\xc3\x83\xc2/'` on changed html.
- `.lead/scratch/` gitignored, worker writes blocked: harnesses in `scripts/<area>/`, temp in `/tmp/t0NN-*`.
- fr NBSP regex run on a whole locale also rewrites unrelated pages: limit it to files the ticket changes.
- fr: spaces before `: ; ? !` and inside « » → U+00A0: `perl -CSD` with `(?<=\S) (?=[:;?!](\s|<|"|$))` and `\x{AB} `/` \x{BB}` (a literal « in the regex never matches); grep ` [:;?!]` = 0.
- App UI labels: `/Users/unaidiaz-chiron/AndroidStudioProjects/Parenting/app/src/main/res/values{,-es,-fr,-pt}/strings.xml` (it/de quote English UI). Diary mood en = "Awful"…"Great" (es «Muy duro»), reviewers flag it wrongly.

## Research sources
- Unfetchable/fake-200: cdc.gov, sbp.com.br, PubMed (use Europe PMC REST), aeped.es (any slug 200; real `www.aeped.es/enfamilia/...`), epicentro.iss.it, salute.gov.it, sante.gouv.fr, anses.fr (bot wall), EUR-Lex (no body via curl). Check bodies. healthychildren.org/cpsc.gov: WebFetch only (cpsc button-battery page 403 even there).
- `reviewer` has no WebFetch: paste the worker's source quotes into its brief.
- Play listing: `curl -sL '…details?id=<pkg>&hl=en&gl=US'`; price-range lines in its HTML belong to "similar apps". Raffy's listing says only "photo diary": diary features come from app strings (`diary_*`). Sprout `com.mas.apps.baby`, Tinybeans `com.tinybeans`.

## Headless QA
- CDP template `.lead/scratch/T-011/cdp.mjs` + `python3 -m http.server <port>`; seed consent 'denied' + Mixpanel stub via `Page.addScriptToEvaluateOnNewDocument`.
- Use `Emulation.setDeviceMetricsOverride` (1280/390). Before full-page shots set `img.loading='eager'`, `scrollBehavior='auto'`, viewport height = page height.
- Articles hubs: `section.topic` rows + `.menu-block`; new articles go in their topic row.
- One-command shots (add `--virtual-time-budget=5000` or the cover shoots blank): `--headless=new --window-size` floors width at ~500 px; for 390 put the page in a 390px iframe centered in a 600px window, then `sips -c H 390` (sips `--cropOffset` is ignored, crops centre). Strip `loading="lazy"` in a temp copy first or below-fold images shoot blank.
- zsh: never name a loop var `path`.
- Long shared worker brief: write it to `/tmp/t0NN/brief-<loc>.md` and prompt "read and follow"; one sed per locale.
- Parallel workers: forbid `seo:all`/`seo:sitemap`/`articles:readtime` (repo-wide rewrites race other workers); lead runs them once after.
- Final page copies in `.lead/designs/T-NNN/`: prefix `final-*` (mockups already hold `styles.css`/`article.css`).
- Translation workers that regenerate files from a /tmp generator wipe seo_sync output and lead fixes (CSS dedupe): rerun `seo:all` after every fix round. es workers copied the template's duplicate `styles.css`/`article.css` links: grep `rel="stylesheet"` count.
- Manifest ids are `article_<snake>`; `data-page-key` must equal it (worker invented a kebab id). aesan.gob.es PDFs time out on WebFetch; BfR PDFs CID-encoded (no text); gov.br/saude says honey <2 y (don't cite for 12 m rule).
- Potty/toilet sources (T-080): AAP `healthychildren.org/.../toilet-training/Pages/the-right-age-to-toilet-train.aspx` (signs page 404s); NHS `nhs.uk/best-start-in-life/toddler/potty-training-your-child/` (old conditions pages removed). No real AEP En Familia page found.
- CSS `content:"…"` text is not translated: use `attr(data-…)` set per locale. `perl -pi` on non-ASCII needs `-CSD` or fr "É" gets mangled.
- Never `rm` files in `.lead/attachments/T-NNN/` you didn't create: owner's pasted images live there untracked (T-080 lost one).
