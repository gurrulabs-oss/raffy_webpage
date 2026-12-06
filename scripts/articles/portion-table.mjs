// Average portion per meal, 6-12 months, from the published weekly menus (en pages; numbers are identical in every locale).
// Parsing reuses check-menu-sums.mjs. Run directly to print the table.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { nums, tag, dayBlocks } from './check-menu-sums.mjs';

const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
const r5 = (v) => Math.round(v / 5) * 5;
const r10 = (v) => Math.round(v / 10) * 10;
// shortcut: classifies by the English label ("Lunch", "Dinner", "Breakfast"); everything else with solid food is a snack. Upgrade if labels change.
const kind = (label) => (/^lunch/i.test(label) ? 'lunch' : /^dinner/i.test(label) ? 'dinner' : /^breakfast/i.test(label) ? 'breakfast' : 'snack');

export function portionRows() {
  const manifest = JSON.parse(readFileSync(new URL('../../seo/articles.manifest.json', import.meta.url), 'utf8'));
  return [6, 7, 8, 9, 10, 11, 12].map((age) => {
    const route = manifest.pages.find((p) => p.id === `article_weekly_menu_${age}_months`).routes.en;
    const html = readFileSync(new URL(`../..${route}`, import.meta.url), 'utf8');
    const g = { lunch: [], dinner: [], breakfast: [], snack: [] };
    const solids = [], milk = [], totals = [];
    for (const d of dayBlocks(html)) {
      let n = 0, ml = 0;
      for (const [, li] of d.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
        const label = (li.match(/meal-label">([^<]*)</) || [])[1] || '';
        const text = li.replace(/<span class="macros">[\s\S]*/, '');
        const kcal = nums((li.match(/<span class="macros">([^<]*)</) || [])[1] || '')[0];
        const grams = [...text.matchAll(/\((\d+) g\b/g)].reduce((s, m) => s + +m[1], 0);
        if (!grams) { ml += nums(text.replace(/<[^>]*>/g, '').match(/(\d+) ml[^\d]*$/)?.[1] || '')[0] || 0; continue; }
        n++; g[kind(label)].push({ grams, kcal });
      }
      solids.push(n); milk.push(ml);
      totals.push(nums((d.match(/<p class="day-total">([^<]*)<\/p>/) || [])[1] || '')[0]);
    }
    const cell = (k) => (g[k].length ? { grams: r5(mean(g[k].map((x) => x.grams))), kcal: r5(mean(g[k].map((x) => x.kcal))) } : null);
    return { age, meals: [Math.min(...solids), Math.max(...solids)], breakfast: cell('breakfast'), lunch: cell('lunch'), dinner: cell('dinner'), snack: cell('snack'), milk: r10(mean(milk)), total: r10(mean(totals)) };
  });
}

export const rows = portionRows();
const at = (a) => rows.find((r) => r.age === a);
// self-check: 7 ages, portions grow with age, 9-month milk matches the page guide (~540 ml +-60), totals plausible
if (rows.length !== 7 || !(at(12).lunch.grams > at(6).lunch.grams) || Math.abs(at(9).milk - 540) > 60 || rows.some((r) => !r.lunch || r.total < 500 || r.total > 900)) throw new Error('portion-table self-check failed');

if (process.argv[1] === fileURLToPath(import.meta.url)) rows.forEach((r) => console.log(JSON.stringify(r)));
