// WHO weight-for-age P3/P50/P97 table (kg) from the calculator's own LMS data. Exports weightRows(); run directly to print it.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DPM = 30.4375, Z = 1.880794; // z of P3/P97
export const MONTHS = [...Array(13).keys(), 15, 18, 21, 24];
const data = JSON.parse(readFileSync(new URL('../../tools/who-lms-data.json', import.meta.url), 'utf8'));
const x = ({ L, M, S }, z) => (L === 0 ? M * Math.exp(S * z) : M * (1 + L * S * z) ** (1 / L));

export function weightRows() {
  const row = (sex, m) => {
    const day = Math.round(m * DPM);
    const r = data.rows.find((r) => r.metric === 'wfa' && r.sex === sex && (m > 12 ? r.ageMonths === m : r.ageDays === day)); // >12 m: one row per whole month
    if (!r) throw new Error(`no wfa row ${sex} day ${day}`);
    return [x(r, -Z), x(r, 0), x(r, Z)].map((v) => v.toFixed(1));
  };
  return MONTHS.map((m) => ({ m, girls: row('female', m), boys: row('male', m) }));
}

export const rows = weightRows();
const at = (m) => rows.find((r) => r.m === m);
const near = (a, b) => Math.abs(a - b) <= 0.1 + 1e-9;
if (!(near(at(0).girls[1], 3.2) && near(at(0).boys[1], 3.3) && near(at(12).girls[1], 8.9) && near(at(12).boys[1], 9.6))) throw new Error('weight-table self-check failed');

if (process.argv[1] === fileURLToPath(import.meta.url)) rows.forEach((r) => console.log(r.m, 'girls', r.girls.join(' / '), '| boys', r.boys.join(' / ')));
