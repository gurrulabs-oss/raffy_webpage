#!/usr/bin/env node
// Self-check: AI referrals by page x source on the fixtures. Usage: node scripts/analytics/check-ai-by-page.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = fs.mkdtempSync(path.join(os.tmpdir(), 't074-ai-'));
const r = spawnSync(process.execPath, [path.join(here, 'mixpanel.mjs'), '--fixtures', path.join(here, 'fixtures'), '--out', out], { encoding: 'utf8' });
assert.equal(r.status, 0, r.stderr);
const f = fs.readdirSync(out).find((n) => /mixpanel.*\.json$/.test(n));
const { current, previous } = JSON.parse(fs.readFileSync(path.join(out, f), 'utf8'));
const A = '/en/articles/ai-check-a.html'; const B = '/es/articulos/ai-check-b.html';
assert.deepEqual(current.aiByPage[A], { 'chatgpt-check': 2, 'perplexity-check': 1 });
assert.deepEqual(current.aiByPage[B], { 'chatgpt-check': 1 });
assert.deepEqual(previous.aiByPage[A], { 'chatgpt-check': 1 });
assert.deepEqual(previous.aiByPage[B], { 'perplexity-check': 1 });
console.log('check-ai-by-page: ok');
