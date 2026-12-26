'use strict';

// New Zealand IRD Working for Families (2025-2026 tax year: 1 April 2025 - 31 March 2026).
// All monetary inputs and outputs are in NZD.
const WFF_RATES_2025_2026 = Object.freeze({
  taxYearLabel: '2025–2026 (1 Apr 2025 – 31 Mar 2026)',
  ftcEldestAnnual: 7524,
  ftcSubsequentAnnual: 6130,
  iwtcBaseAnnual: 5044, // $97/wk for 1-3 children
  iwtcExtraChildAnnual: 780, // +$15/wk per 4th+ child
  abatementThreshold: 42700,
  abatementRate: 0.27,
  bestStartAnnual: 3838,
  bestStartThreshold: 79000,
  bestStartAbatementRate: 0.21,
  weeksPerYear: 52,
  fortnightsPerYear: 26
});

const CHART_MIN = 0;
const CHART_MAX = 150000;
const CHART_STEP = 2500;

function clampNumber(val, min, max, fallback) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function clampInt(val, min, max, fallback) {
  const n = Math.round(Number(val));
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeConfig(input = {}) {
  const familyIncome = Math.round(clampNumber(input.familyIncome, 0, 250000, 55000));
  const children = clampInt(input.children, 0, 10, 1);
  const bsUnder1 = clampInt(input.bsUnder1, 0, children, 0);
  const bsAge1to2 = clampInt(input.bsAge1to2, 0, Math.max(0, children - bsUnder1), 0);
  const inPaidWork = input.inPaidWork !== false;
  return { familyIncome, children, bsUnder1, bsAge1to2, inPaidWork };
}

function evaluateWorkingForFamilies(input = {}) {
  const cfg = normalizeConfig(input);
  const r = WFF_RATES_2025_2026;

  // Family Tax Credit (FTC): eldest child + subsequent children.
  const ftcFullAnnual = cfg.children <= 0
    ? 0
    : r.ftcEldestAnnual + (cfg.children - 1) * r.ftcSubsequentAnnual;

  // In-Work Tax Credit (IWTC): requires at least 1 child and qualifying paid work.
  const iwtcFullAnnual = (cfg.children <= 0 || !cfg.inPaidWork)
    ? 0
    : r.iwtcBaseAnnual + Math.max(0, cfg.children - 3) * r.iwtcExtraChildAnnual;

  // 27% abatement above $42,700 reduces FTC first, then IWTC.
  const excessIncome = Math.max(0, cfg.familyIncome - r.abatementThreshold);
  const rawMainAbatement = excessIncome * r.abatementRate;

  const ftcAbatedAnnual = Math.min(ftcFullAnnual, rawMainAbatement);
  const ftcAnnual = Math.max(0, ftcFullAnnual - ftcAbatedAnnual);
  const leftoverAbatement = Math.max(0, rawMainAbatement - ftcFullAnnual);

  const iwtcAbatedAnnual = Math.min(iwtcFullAnnual, leftoverAbatement);
  const iwtcAnnual = Math.max(0, iwtcFullAnnual - iwtcAbatedAnnual);

  // Best Start Tax Credit: Year 1 (under age 1) universal; Years 2-3 (ages 1-2) 21% abatement over $79,000.
  const bsYear1Annual = cfg.bsUnder1 * r.bestStartAnnual;
  const bsYear23FullAnnual = cfg.bsAge1to2 * r.bestStartAnnual;
  const bsAbatement = cfg.bsAge1to2 > 0
    ? Math.min(bsYear23FullAnnual, Math.max(0, (cfg.familyIncome - r.bestStartThreshold) * r.bestStartAbatementRate))
    : 0;
  const bsYear23Annual = Math.max(0, bsYear23FullAnnual - bsAbatement);
  const bsAnnual = bsYear1Annual + bsYear23Annual;

  const totalFullAnnual = ftcFullAnnual + iwtcFullAnnual + bsYear1Annual + bsYear23FullAnnual;
  const totalAbatementAnnual = ftcAbatedAnnual + iwtcAbatedAnnual + bsAbatement;
  const totalAnnual = ftcAnnual + iwtcAnnual + bsAnnual;

  const totalWeekly = totalAnnual / r.weeksPerYear;
  const totalFortnightly = totalAnnual / r.fortnightsPerYear;
  const ftcWeekly = ftcAnnual / r.weeksPerYear;
  const iwtcWeekly = iwtcAnnual / r.weeksPerYear;
  const bsWeekly = bsAnnual / r.weeksPerYear;

  const mainFullAnnual = ftcFullAnnual + iwtcFullAnnual;
  const mainCutoffIncome = mainFullAnnual > 0
    ? Math.round(r.abatementThreshold + mainFullAnnual / r.abatementRate)
    : r.abatementThreshold;
  const bsCutoffIncome = cfg.bsAge1to2 > 0
    ? Math.round(r.bestStartThreshold + bsYear23FullAnnual / r.bestStartAbatementRate)
    : null;

  let status = 'full';
  if (cfg.children === 0) status = 'none';
  else if (totalAnnual <= 0.005) status = 'zero';
  else if (ftcAnnual + iwtcAnnual <= 0.005 && bsAnnual > 0) status = 'beststart';
  else if (totalAbatementAnnual > 0.005) status = 'abating';

  return {
    config: cfg,
    status,
    ftcFullAnnual,
    iwtcFullAnnual,
    bsYear1Annual,
    bsYear23FullAnnual,
    bsYear23Annual,
    ftcAbatedAnnual,
    iwtcAbatedAnnual,
    bsAbatement,
    ftcAnnual,
    iwtcAnnual,
    bsAnnual,
    ftcWeekly,
    iwtcWeekly,
    bsWeekly,
    totalFullAnnual,
    totalAbatementAnnual,
    totalAnnual,
    totalWeekly,
    totalFortnightly,
    mainCutoffIncome,
    bsCutoffIncome
  };
}

function computeAbatementCurve(input = {}) {
  const cfg = normalizeConfig(input);
  const current = evaluateWorkingForFamilies(cfg);
  const stops = new Set();
  for (let inc = CHART_MIN; inc <= CHART_MAX; inc += CHART_STEP) stops.add(inc);
  stops.add(WFF_RATES_2025_2026.abatementThreshold);
  if (cfg.bsAge1to2 > 0) stops.add(WFF_RATES_2025_2026.bestStartThreshold);
  if (current.mainCutoffIncome >= CHART_MIN && current.mainCutoffIncome <= CHART_MAX) {
    stops.add(current.mainCutoffIncome);
  }
  if (current.bsCutoffIncome !== null && current.bsCutoffIncome >= CHART_MIN && current.bsCutoffIncome <= CHART_MAX) {
    stops.add(current.bsCutoffIncome);
  }
  const sorted = [...stops].sort((a, b) => a - b);
  const points = sorted.map(inc => {
    const res = evaluateWorkingForFamilies({ ...cfg, familyIncome: inc });
    return {
      income: inc,
      totalAnnual: res.totalAnnual,
      totalWeekly: res.totalWeekly,
      ftcAnnual: res.ftcAnnual,
      iwtcAnnual: res.iwtcAnnual,
      bsAnnual: res.bsAnnual
    };
  });
  return { points, current };
}

if (typeof module !== 'undefined') {
  module.exports = {
    WFF_RATES_2025_2026,
    CHART_MIN,
    CHART_MAX,
    normalizeConfig,
    evaluateWorkingForFamilies,
    computeAbatementCurve
  };
}
