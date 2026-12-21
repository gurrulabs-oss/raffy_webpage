// Free next-nap calculator core: age-based STARTING wake window only (no per-baby adaptation, no history).
// Mirrors the Raffy app's predictor (T-072 algo.js) for a baby with no logs: prior = age table (interpolated between
// band middles, +15 min from 60 days), centre = mean of its min/max, width from sigma/priorDays clamped 20..30.
// Position: the user gives "last wake-up", so we use 'mid' (no first-of-day x0.9 factor, no bedtime anchor).
// Browser: plain <script> -> window.RaffyNextNap. Node/ESM: import { predict, windowsTable }.
const DAYS_PER_MONTH = 30.4375;
// [band end (days), min, max] wake window in minutes
const TABLE = [[60, 30, 105], [120, 60, 120], [180, 90, 150], [210, 120, 180], [300, 150, 210], [365, 180, 240], [1e9, 180, 300]];
const SHIFT = 15, SHIFT_FROM = 60, SIGMA = 0.7, PRIOR_DAYS = 2, MIN_W = 20, MAX_W = 30;

function windowRange(ageDays) {
  let lo = 0;
  const pts = TABLE.map(([end, mn, mx]) => {
    const s = lo >= SHIFT_FROM ? SHIFT : 0, hi = end >= 1e9 ? lo + 365 : end, pt = [(lo + hi) / 2, [mn + s, mx + s]];
    lo = end; return pt;
  });
  if (!(ageDays > pts[0][0])) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (ageDays <= pts[i][0]) {
      const [x0, a] = pts[i - 1], [x1, b] = pts[i], t = (ageDays - x0) / (x1 - x0);
      return a.map((v, k) => v + t * (b[k] - v));
    }
  }
  return pts[pts.length - 1][1];
}

function predict(ageMonths, wakeTime) {
  if (typeof ageMonths === "string" && ageMonths.trim() === "") return { error: "age" };
  const age = Number(ageMonths);
  if (!Number.isFinite(age) || age < 0 || age > 24) return { error: "age" };
  const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(String(wakeTime).trim());
  if (!m) return { error: "time" };
  const [mn, mx] = windowRange(Math.floor(age * DAYS_PER_MONTH));
  const sp = Math.sqrt(1 / PRIOR_DAYS + 1) * SIGMA, c = (mn + mx) / 2;
  const w = Math.min(Math.max(c * (Math.exp(0.67 * sp) - Math.exp(-0.67 * sp)), MIN_W), MAX_W);
  const wake = +m[1] * 60 + +m[2];
  const hm = (x) => { x = ((Math.round(x / 5) * 5) % 1440 + 1440) % 1440; return String(Math.floor(x / 60)).padStart(2, "0") + ":" + String(x % 60).padStart(2, "0"); };
  return { start: hm(wake + c - w / 2), end: hm(wake + c + w / 2), windowMin: [Math.round(mn), Math.round(mx)] };
}

function windowsTable() {
  return Array.from({ length: 25 }, (_, month) => ({ month, windowMin: windowRange(Math.floor(month * DAYS_PER_MONTH)).map(Math.round) }));
}

if (typeof window !== "undefined") window.RaffyNextNap = { predict, windowsTable };

// Expected values generated from algo.js (napModel:false, night + nap logged, tz UTC; 18 m = mid formula, the app itself would give bedtime there) for wake 10:45.
async function selfTest() {
  const assert = (await import("node:assert/strict")).default;
  const golden = { 3: ["12:15", "12:45"], 6: ["13:05", "13:35"], 9: ["13:50", "14:20"], 12: ["14:20", "14:50"], 18: ["14:45", "15:15"] };
  for (const [age, [s, e]] of Object.entries(golden)) {
    const r = predict(Number(age), "10:45");
    assert.deepEqual([r.start, r.end], [s, e], `age ${age}`);
  }
  assert.equal(predict(-1, "10:00").error, "age");
  assert.equal(predict(25, "10:00").error, "age");
  assert.equal(predict(NaN, "10:00").error, "age");
  assert.equal(predict(6, "25:00").error, "time");
  assert.equal(predict(6, "").error, "time");
  assert.equal(windowsTable().length, 25);
  console.log("next-nap self-test OK");
}
if (typeof process !== "undefined" && process.argv && process.argv.includes("--self-test") && process.argv[1] && process.argv[1].endsWith("next-nap.js")) await selfTest();
export { predict, windowsTable };
