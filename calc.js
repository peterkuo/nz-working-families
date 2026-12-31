/* Auto-generated single-engine calc.js by webapp-kit/tools/compile-calc.mjs (v1.2).
 * Source of truth: tools/calculator-kit/descriptor.json -> calc-descriptor.js + calc-kit.js.
 */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  root.nzWorkingFamiliesCalc = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, (root) => {
  'use strict';

  const CK = (typeof module === 'object' && module.exports)
    ? require('./calc-kit.js')
    : root.CalculatorKit;
  const DESC = (typeof module === 'object' && module.exports)
    ? require('./calc-descriptor.js')
    : root.CalculatorDescriptor;

  if (!CK || !DESC) {
    throw new Error('nz-working-families: calc-kit.js and calc-descriptor.js must be loaded before calc.js');
  }

  const engine = CK.createCalculatorEngine(DESC);

  const LAW_META = Object.freeze({
    ruleSetId: "nz-wff-2026-27",
    region: "NZ",
    taxYear: "2026–27",
    effectiveFrom: "2026-04-01",
    effectiveTo: "2027-03-31",
    reviewDue: "2027-04-01",
    authority: "Inland Revenue (IRD New Zealand)",
    officialUrl: "https://www.ird.govt.nz/working-for-families",
    currency: "NZD",
    timeZone: "Pacific/Auckland"
  });

  const STORAGE_KEYS = Object.freeze({
    stateV2: 'nz-working-families-state-v2',
    mirrorV2: 'nz-working-families-mirror-v2',
    optIn: 'nz-working-families-optin-v2',
    optInGen: 'nz-working-families-optingen-v2',
    lang: 'nz-working-families-lang-v1'
  });

  const DEFAULTS = Object.freeze({
  "familyIncomeNzd": "54900",
  "grossFtcAndIwtcAnnualNzd": "10000",
  "bestStartChildren": "0",
  "payCycle": "weekly"
});

  const PRESETS = Object.freeze({
  "threshold44k": {
    "familyIncomeNzd": "44900",
    "grossFtcAndIwtcAnnualNzd": "10000",
    "bestStartChildren": "0",
    "payCycle": "weekly"
  },
  "abating54k": {
    "familyIncomeNzd": "54900",
    "grossFtcAndIwtcAnnualNzd": "10000",
    "bestStartChildren": "0",
    "payCycle": "weekly"
  },
  "mid64k": {
    "familyIncomeNzd": "64900",
    "grossFtcAndIwtcAnnualNzd": "10000",
    "bestStartChildren": "1",
    "payCycle": "fortnightly"
  },
  "bestStart89k": {
    "familyIncomeNzd": "89000",
    "grossFtcAndIwtcAnnualNzd": "7670",
    "bestStartChildren": "1",
    "payCycle": "weekly"
  }
});

  const DEFAULT_EVAL_DATE = '2026-06-01';

  function createDefaultRuntimeState() {
    return { ...DEFAULTS };
  }

  function normalizeOutputVal(v) {
    if (typeof v === 'bigint') {
      const n = Number(v);
      return Number.isSafeInteger(n) ? n : v.toString();
    }
    return v;
  }

  function evaluate(input, options) {
    if (!input || typeof input !== 'object' || Array.isArray(input)) {
      return { ok: false, reason: 'invalid-input', errorField: null, errors: [] };
    }
    const evalDate = (options && Object.prototype.hasOwnProperty.call(options, 'evaluationDate') && options.evaluationDate !== undefined)
      ? options.evaluationDate
      : DEFAULT_EVAL_DATE;

    const res = engine.evaluate(input, { evaluationDate: evalDate });
    if (!res || !res.actionsAllowed) {
      const firstErr = Array.isArray(res?.errors) && res.errors.length ? res.errors[0] : null;
      return {
        ok: false,
        reason: res?.reason || firstErr?.code || 'validation-error',
        errorField: res?.errorField || firstErr?.field || (res?.reason === 'invalid-evaluation-date' ? 'evaluationDate' : null),
        errors: res?.errors || []
      };
    }

    const out = {
      ok: true,
      ruleSetId: res.snapshot.ruleSetId,
      evaluationDate: res.snapshot.evaluationDate
    };
    for (const [k, v] of Object.entries(res.snapshot.outputs || {})) {
      out[k] = normalizeOutputVal(v);
    }
    return out;
  }

  function evaluateRuntimeWithDrafts(state, drafts, options) {
    const merged = { ...(state || DEFAULTS), ...(drafts || {}) };
    return evaluate(merged, options);
  }

  function isValidStateV2(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return false;
    for (const k of Object.keys(DEFAULTS)) {
      if (!Object.prototype.hasOwnProperty.call(raw, k)) return false;
      if (typeof raw[k] !== 'string' && typeof raw[k] !== 'number') return false;
    }
    return evaluate(raw).ok === true;
  }

  return Object.freeze({
    LAW_META,
    STORAGE_KEYS,
    DEFAULTS,
    PRESETS,
    DEFAULT_EVAL_DATE,
    createDefaultRuntimeState,
    isValidStateV2,
    compute: evaluate,
    computeNzWorkingFamilies: evaluate,
    evaluateRuntimeWithDrafts
  });
});
