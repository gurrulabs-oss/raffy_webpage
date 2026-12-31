// Renders assets/compare/app-<coach|diary|diapers>-<locale>.webp (720x1120) from screens.html. Needs Google Chrome and cwebp.
// Usage: node scripts/articles/app-screens/render.mjs <captures dir>   (dir with <locale>/coach-plan.png, 1080x2400, from the Raffy app repo)
// Without the captures dir only diary and diapers are rendered.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const here = fileURLToPath(new URL('.', import.meta.url));
const out = resolve(here, '../../../assets/compare');
const raw = process.argv[2] && pathToFileURL(resolve(process.argv[2])).href;
const tmp = mkdtempSync(join(tmpdir(), 'app-screens-'));
const chrome = (...args) => execFileSync(CHROME, ['--headless', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', '--window-size=1080,1680', '--virtual-time-budget=3000', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 26 });

mkdirSync(out, { recursive: true });
for (const screen of raw ? ['coach', 'diary', 'diapers'] : ['diary', 'diapers']) {
  for (const lang of ['en', 'es', 'fr', 'pt', 'de', 'it']) {
    const url = `${pathToFileURL(join(here, 'screens.html')).href}?${new URLSearchParams({ screen, lang, raw: raw ?? '' })}`;
    const problem = chrome('--dump-dom', url).match(/<title>(OVERFLOW[^<]*)/);
    if (problem) throw new Error(`${screen} ${lang}: ${problem[1]}`);
    const png = join(tmp, 'shot.png'), webp = join(out, `app-${screen}-${lang}.webp`);
    chrome(`--screenshot=${png}`, url);
    execFileSync('cwebp', ['-quiet', '-q', '80', '-m', '6', '-sharp_yuv', '-resize', '720', '1120', png, '-o', webp]);
    console.log(webp, `${Math.round(statSync(webp).size / 1024)} KB`);
  }
}
rmSync(tmp, { recursive: true });
