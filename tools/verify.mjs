import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { createCalculatorEngine } from './calculator-kit/runtime/engine.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');

const calc = require(path.join(root, 'calc.js'));
const shell = require(path.join(root, 'calc-shell.js'));
const descriptor = require(path.join(root, 'calc-descriptor.js'));
const descriptorJson = JSON.parse(read('tools/calculator-kit/descriptor.json'));
const oracles = JSON.parse(read('tools/oracles/index.json'));
const { messages } = require(path.join(root, 'locales.js'));

const BASE_DEFAULTS = Object.fromEntries(descriptor.inputs.map(f => [f.id, String(f.default)]));

test('R219 test scope is versioned, linked and confirmed', () => {
  const profile = JSON.parse(read('tools/test-profile.json'));
  assert.equal(profile.status, 'confirmed');
  assert.equal(profile.checkedVersion, 'v004');
  assert.ok(Array.isArray(profile.tasks) && profile.tasks.length >= 1);
  assert.match(read('docs/HANDOFF.md'), /test-profile\.json/);
  validateDirectoryNames(JSON.parse(read('tools/directory-names.json')));
});

test('HTML invariants, zero inline styles, mobile first-screen 3 metrics, manual copy box, and SHA-256 CSP offline bundle', () => {
  const html = read('index.html');
  assert.match(html, /<html\b[^>]*\blang="en"[^>]*\bdata-region="NZ"/);
  assert.doesNotMatch(html, /\sstyle="/);
  assert.match(html, /<dialog\b[^>]*\bid="aboutDialog"[^>]*\baria-labelledby="aboutTitle"/);
  assert.match(html, /id="msNetAnnualVal"/);
  assert.match(html, /id="msPerCycleVal"/);
  assert.match(html, /id="msAbatementVal"/);
  assert.match(html, /id="manualCopyBox"/);
  const offline = read('offline.html');
  assert.match(offline, /Content-Security-Policy/);
  assert.match(offline, /sha256-/);
  assert.doesNotMatch(offline, /unsafe-inline/i);
  assert.deepStrictEqual(descriptor, descriptorJson);
});

test('Bilingual en + zh-TW dictionary completeness (including update & recovery keys)', () => {
  const enKeys = Object.keys(messages.en).sort();
  const zhKeys = Object.keys(messages['zh-TW']).sort();
  assert.deepStrictEqual(zhKeys, enKeys);
  const html = read('index.html');
  for (const [, field] of html.matchAll(/data-text="([^"]+)"/g)) {
    assert.ok(messages.en[field], `Missing en.${field}`);
    assert.ok(messages['zh-TW'][field], `Missing zh-TW.${field}`);
  }
  for (const k of ['checking', 'latest', 'updated', 'updateFailed', 'conflictNotice', 'corruptNotice', 'clearFailedNotice', 'clearCorruptOnly', 'manualCopyLabel']) {
    assert.ok(messages.en[k] && messages['zh-TW'][k], `missing key ${k}`);
  }
});

test('T1-URGENT statutory regression guards: 2026-27 IRD WfF ($44,900 @ 27.5%, IWTC $147/wk, Best Start $77/wk @ 21% > $79k)', () => {
  const atThreshold = calc.computeNzWorkingFamilies({ ...BASE_DEFAULTS, familyIncomeNzd: '44900' }, { evaluationDate: '2026-06-01' });
  assert.equal(atThreshold.ok, true);
  assert.equal(atThreshold.abatementAnnualCents, 0, '2026-27 NZ$44,900 must have $0 abatement');
  assert.equal(atThreshold.netWffAnnualCents, 1000000);

  const plus10k = calc.computeNzWorkingFamilies({ ...BASE_DEFAULTS, familyIncomeNzd: '54900' }, { evaluationDate: '2026-06-01' });
  assert.equal(plus10k.ok, true);
  assert.equal(plus10k.abatementAnnualCents, 275000, '2026-27 +$10k over $44,900 must abate $2,750 (27.5%)');
  assert.equal(plus10k.netWffAnnualCents, 725000);

  const plus20k = calc.computeNzWorkingFamilies({ ...BASE_DEFAULTS, familyIncomeNzd: '64900' }, { evaluationDate: '2026-06-01' });
  assert.equal(plus20k.ok, true);
  assert.equal(plus20k.abatementAnnualCents, 550000, '2026-27 +$20k over $44,900 must abate $5,500 (27.5%)');
  assert.equal(plus20k.netWffAnnualCents, 450000);

  const bs89k = calc.computeNzWorkingFamilies({ ...BASE_DEFAULTS, familyIncomeNzd: '89000', grossFtcAndIwtcAnnualNzd: '0', bestStartChildren: '1' }, { evaluationDate: '2026-06-01' });
  assert.equal(bs89k.ok, true);
  assert.equal(bs89k.bsAbatementAnnualCents, 210000, 'Best Start +$10k over $79,000 must abate $2,100 (21%)');
  assert.equal(bs89k.netBestStartAnnualCents, 190400);
  assert.equal(bs89k.iwtcMaxWeeklyCents, 14700);
  assert.equal(bs89k.iwtcMaxAnnualCents, 767000);
  assert.equal(bs89k.bestStartWeeklyCents, 7700);
  assert.equal(bs89k.bestStartThresholdCents, 7900000);
});

test('All 34 independent-hand-calculation Oracles match BOTH computeNzWorkingFamilies AND native descriptor engine', () => {
  const engine = createCalculatorEngine(descriptor);
  assert.ok(oracles.cases.length >= 34);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation');
    const opt = { evaluationDate: c.evaluationDate };
    const a = calc.computeNzWorkingFamilies(c.input, opt);
    assert.equal(a.ok, true, `calc.js failed on ${c.id}: ${a.reason}`);
    const bRes = engine.evaluate(c.input, opt);
    assert.ok(bRes && bRes.snapshot && bRes.snapshot.outputs, `descriptor engine failed on ${c.id}`);
    const b = bRes.snapshot.outputs;
    for (const [k, exp] of Object.entries(c.expected)) {
      if (typeof exp === 'number') {
        assert.strictEqual(typeof a[k], 'number', `calc.js type mismatch ${c.id}.${k} (got ${typeof a[k]})`);
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(Number(b[k]), exp, `descriptor mismatch ${c.id}.${k}`);
      } else {
        assert.strictEqual(a[k], exp, `calc.js mismatch ${c.id}.${k}`);
        assert.strictEqual(b[k], exp, `descriptor mismatch ${c.id}.${k}`);
      }
    }
  }
});

test('Dual-layer input validation rejects malformed dates, out-of-window dates, grouped/3dp NZD, out-of-range amounts, and invalid enums', () => {
  const engine = createCalculatorEngine(descriptor);

  const badCases = [
    [{ ...BASE_DEFAULTS, familyIncomeNzd: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, familyIncomeNzd: '1000001' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, familyIncomeNzd: '54,900' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, familyIncomeNzd: '54900.123' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossFtcAndIwtcAnnualNzd: '-1' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossFtcAndIwtcAnnualNzd: '100001' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, grossFtcAndIwtcAnnualNzd: '10,000' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, bestStartChildren: '4' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS, payCycle: 'monthly' }, '2026-06-01'],
    [{ ...BASE_DEFAULTS }, '2026-02-30'],
    [{ ...BASE_DEFAULTS }, '2026-03-31'],
    [{ ...BASE_DEFAULTS }, '2027-04-01']
  ];

  for (const [inp, dt] of badCases) {
    assert.equal(calc.computeNzWorkingFamilies(inp, { evaluationDate: dt }).ok, false, `calc.js should reject ${JSON.stringify(inp)} @ ${dt}`);
    assert.equal(engine.evaluate(inp, { evaluationDate: dt }).actionsAllowed, false, `native engine should reject ${JSON.stringify(inp)} @ ${dt}`);
  }
});

test('Shell CSV formula-injection guard, clean share URL, and V2 storage opt-in/clear invariants', () => {
  assert.equal(shell.escapeCsvCell('=1+1'), `"'=1+1"`);
  assert.equal(shell.escapeCsvCell('+SUM(A1)'), `"'+SUM(A1)"`);
  assert.equal(shell.getCleanShareUrl('nz-working-families', { protocol: 'file:', origin: 'null', pathname: '/x' }), 'https://peterkuo.github.io/nz-working-families/');
  assert.equal(shell.getCleanShareUrl('nz-working-families', { protocol: 'https:', origin: 'https://example.test', pathname: '/nz-working-families/' }), 'https://example.test/nz-working-families/');
  assert.equal(calc.isValidStateV2(null), false);
  assert.equal(calc.isValidStateV2({ ...BASE_DEFAULTS, payCycle: 'invalid' }), false);
  assert.equal(calc.isValidStateV2(BASE_DEFAULTS), true);
  assert.equal(Object.keys(calc.PRESETS).length, 4);
  for (const [k, p] of Object.entries(calc.PRESETS)) {
    assert.equal(calc.computeNzWorkingFamilies(p).ok, true, `Preset ${k} must evaluate cleanly`);
  }
});
