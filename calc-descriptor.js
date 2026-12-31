'use strict';
// Auto-generated calculator-kit descriptor payload for classic script & CommonJS adapters.
(function (root) {
  const descriptor = Object.freeze({
  "schemaVersion": "1.0.0",
  "id": "nz-working-families",
  "revision": "1.2.0",
  "mode": "production",
  "templates": [
    "A",
    "B"
  ],
  "crossPeriodPolicy": "eventDate",
  "LAW_META": {
    "region": "NZ",
    "jurisdiction": "New Zealand (IRD — Inland Revenue)",
    "taxYear": "2026–27",
    "effectiveFrom": "2026-04-01",
    "effectiveTo": "2027-03-31",
    "reviewDue": "2027-04-01",
    "authority": "Inland Revenue (IRD New Zealand)",
    "officialUrl": "https://www.ird.govt.nz/working-for-families",
    "checkedAt": "2026-12-31",
    "timeZone": "Pacific/Auckland",
    "sources": [
      "Inland Revenue (IRD New Zealand) — Working for Families Tax Credits 2026–27 (Income Tax Act 2007 Part M, effective 1 April 2026: NZ$44,900 abatement threshold at 27.5% abatement rate).",
      "Inland Revenue (IRD New Zealand) — In-Work Tax Credit (up to NZ$147/wk / NZ$7,670/yr for 1–3 children) and Best Start Tax Credit (NZ$77/wk, income-tested at 21% above NZ$79,000 from Year 1 for births on/after 1 April 2026)."
    ],
    "exclusions": [
      "Excludes Minimum Family Tax Credit (MFTC), Accommodation Supplement, shared-care day-count splits, and partial-year entitlement adjustments.",
      "Best Start Year-1 income test applies to children born on or after 1 April 2026; children born before 1 April 2026 remain under transitional Year-1 rules."
    ],
    "assumptions": [
      "All NZD amounts are rounded half-up to 2 decimal places (cents).",
      "Weekly and fortnightly equivalents divide annual net entitlements by 52 and 26 respectively; Best Start annualised entitlement uses 52 weeks × NZ$77 = NZ$4,004/yr per eligible child."
    ]
  },
  "privacy": {
    "storage": "optIn",
    "share": "none",
    "shareFields": [],
    "allowSensitiveShare": false
  },
  "ruleSets": [
    {
      "id": "nz-wff-2026-27",
      "from": "2026-04-01",
      "toExclusive": "2027-04-01",
      "paramsRef": "nzWff202627"
    }
  ],
  "format": {
    "currency": "NZD",
    "moneyDigits": 2,
    "decimal": ".",
    "group": ",",
    "date": "YYYY-MM-DD",
    "rounding": "HALF_UP"
  },
  "inputs": [
    {
      "id": "familyIncomeNzd",
      "type": "money",
      "min": "0",
      "max": "100000000",
      "default": "54900",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "grossFtcAndIwtcAnnualNzd",
      "type": "money",
      "min": "0",
      "max": "10000000",
      "default": "10000",
      "allowGrouping": false,
      "privacy": "private",
      "required": true
    },
    {
      "id": "bestStartChildren",
      "type": "enum",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "default": "0",
      "privacy": "private",
      "required": true
    },
    {
      "id": "payCycle",
      "type": "enum",
      "options": [
        "weekly",
        "fortnightly",
        "annual"
      ],
      "default": "weekly",
      "privacy": "private",
      "required": true
    }
  ],
  "params": {
    "nzWff202627": {
      "zero": "0",
      "one": "1",
      "two": "2",
      "three": "3",
      "four": "4",
      "twentyOne": "21",
      "twentySix": "26",
      "fiftyTwo": "52",
      "hundred": "100",
      "twoSeventyFive": "275",
      "thousand": "1000",
      "abatementThresholdCents": "4490000",
      "iwtcMaxWeeklyCents": "14700",
      "iwtcMaxAnnualCents": "767000",
      "bestStartWeeklyCents": "7700",
      "bestStartAnnualPerChildCents": "400400",
      "bestStartThresholdCents": "7900000",
      "validBsChildrenTable": {
        "0": "1",
        "1": "1",
        "2": "1",
        "3": "1"
      },
      "bsChildrenCountTable": {
        "0": "0",
        "1": "1",
        "2": "2",
        "3": "3"
      },
      "validPayCycleTable": {
        "weekly": "1",
        "fortnightly": "1",
        "annual": "1"
      },
      "payCycleDivisorTable": {
        "weekly": "52",
        "fortnightly": "26",
        "annual": "1"
      }
    }
  },
  "nodes": [
    {
      "id": "guardIncome",
      "op": "round.clamp",
      "args": [
        "$in.familyIncomeNzd"
      ],
      "hardMin": "0",
      "hardMax": "100000000",
      "errorField": "familyIncomeNzd"
    },
    {
      "id": "guardGross",
      "op": "round.clamp",
      "args": [
        "$in.grossFtcAndIwtcAnnualNzd"
      ],
      "hardMin": "0",
      "hardMax": "10000000",
      "errorField": "grossFtcAndIwtcAnnualNzd"
    },
    {
      "id": "bsValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validBsChildrenTable",
        "$in.bestStartChildren"
      ]
    },
    {
      "id": "guardBsChildren",
      "op": "round.clamp",
      "args": [
        "$n.bsValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "bestStartChildren"
    },
    {
      "id": "cycleValidRaw",
      "op": "lookup.exact",
      "args": [
        "$p.validPayCycleTable",
        "$in.payCycle"
      ]
    },
    {
      "id": "guardPayCycle",
      "op": "round.clamp",
      "args": [
        "$n.cycleValidRaw"
      ],
      "hardMin": "1",
      "hardMax": "1",
      "errorField": "payCycle"
    },
    {
      "id": "excessIncomeRaw",
      "op": "math.sub",
      "args": [
        "$in.familyIncomeNzd",
        "$p.abatementThresholdCents"
      ],
      "requires": [
        "$n.guardIncome",
        "$n.guardGross",
        "$n.guardBsChildren",
        "$n.guardPayCycle"
      ]
    },
    {
      "id": "excessIncomeCents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.excessIncomeRaw"
      ]
    },
    {
      "id": "abatementAnnualCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.excessIncomeCents",
        "$p.twoSeventyFive",
        "$p.thousand"
      ]
    },
    {
      "id": "appliedAbatementCents",
      "op": "math.min",
      "args": [
        "$in.grossFtcAndIwtcAnnualNzd",
        "$n.abatementAnnualCents"
      ]
    },
    {
      "id": "netWffRaw",
      "op": "math.sub",
      "args": [
        "$in.grossFtcAndIwtcAnnualNzd",
        "$n.abatementAnnualCents"
      ]
    },
    {
      "id": "netWffAnnualCents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.netWffRaw"
      ]
    },
    {
      "id": "netWffWeeklyCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.netWffAnnualCents",
        "$p.one",
        "$p.fiftyTwo"
      ]
    },
    {
      "id": "cutoffAdditionCents",
      "op": "math.mulDivRound",
      "args": [
        "$in.grossFtcAndIwtcAnnualNzd",
        "$p.thousand",
        "$p.twoSeventyFive"
      ]
    },
    {
      "id": "cutoffIncomeCents",
      "op": "math.add",
      "args": [
        "$p.abatementThresholdCents",
        "$n.cutoffAdditionCents"
      ]
    },
    {
      "id": "bsCount",
      "op": "lookup.exact",
      "args": [
        "$p.bsChildrenCountTable",
        "$in.bestStartChildren"
      ]
    },
    {
      "id": "bsGrossAnnualCents",
      "op": "math.mul",
      "args": [
        "$n.bsCount",
        "$p.bestStartAnnualPerChildCents"
      ]
    },
    {
      "id": "bsExcessRaw",
      "op": "math.sub",
      "args": [
        "$in.familyIncomeNzd",
        "$p.bestStartThresholdCents"
      ]
    },
    {
      "id": "bsExcessIncomeCents",
      "op": "math.max",
      "args": [
        "$p.zero",
        "$n.bsExcessRaw"
      ]
    },
    {
      "id": "bsRawAbatementCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.bsExcessIncomeCents",
        "$p.twentyOne",
        "$p.hundred"
      ]
    },
    {
      "id": "bsAbatementAnnualCents",
      "op": "math.min",
      "args": [
        "$n.bsGrossAnnualCents",
        "$n.bsRawAbatementCents"
      ]
    },
    {
      "id": "netBestStartAnnualCents",
      "op": "math.sub",
      "args": [
        "$n.bsGrossAnnualCents",
        "$n.bsAbatementAnnualCents"
      ]
    },
    {
      "id": "netBestStartWeeklyCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.netBestStartAnnualCents",
        "$p.one",
        "$p.fiftyTwo"
      ]
    },
    {
      "id": "totalGrossAnnualCents",
      "op": "math.add",
      "args": [
        "$in.grossFtcAndIwtcAnnualNzd",
        "$n.bsGrossAnnualCents"
      ]
    },
    {
      "id": "totalAppliedAbatementCents",
      "op": "math.add",
      "args": [
        "$n.appliedAbatementCents",
        "$n.bsAbatementAnnualCents"
      ]
    },
    {
      "id": "totalNetAnnualCents",
      "op": "math.add",
      "args": [
        "$n.netWffAnnualCents",
        "$n.netBestStartAnnualCents"
      ]
    },
    {
      "id": "totalNetWeeklyCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalNetAnnualCents",
        "$p.one",
        "$p.fiftyTwo"
      ]
    },
    {
      "id": "totalNetFortnightlyCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalNetAnnualCents",
        "$p.one",
        "$p.twentySix"
      ]
    },
    {
      "id": "payCycleDivisor",
      "op": "lookup.exact",
      "args": [
        "$p.payCycleDivisorTable",
        "$in.payCycle"
      ]
    },
    {
      "id": "perCycleNetCents",
      "op": "math.mulDivRound",
      "args": [
        "$n.totalNetAnnualCents",
        "$p.one",
        "$n.payCycleDivisor"
      ]
    },
    {
      "id": "hasGross",
      "op": "logic.gt",
      "args": [
        "$n.totalGrossAnnualCents",
        "$p.zero"
      ]
    },
    {
      "id": "hasTotalNet",
      "op": "logic.gt",
      "args": [
        "$n.totalNetAnnualCents",
        "$p.zero"
      ]
    },
    {
      "id": "hasMainNet",
      "op": "logic.gt",
      "args": [
        "$n.netWffAnnualCents",
        "$p.zero"
      ]
    },
    {
      "id": "hasBsNet",
      "op": "logic.gt",
      "args": [
        "$n.netBestStartAnnualCents",
        "$p.zero"
      ]
    },
    {
      "id": "hasAbatement",
      "op": "logic.gt",
      "args": [
        "$n.totalAppliedAbatementCents",
        "$p.zero"
      ]
    },
    {
      "id": "noMainNet",
      "op": "logic.not",
      "args": [
        "$n.hasMainNet"
      ]
    },
    {
      "id": "isBsOnly",
      "op": "logic.and",
      "args": [
        "$n.noMainNet",
        "$n.hasBsNet"
      ]
    },
    {
      "id": "stAbateOrFull",
      "op": "logic.if",
      "args": [
        "$n.hasAbatement",
        "$p.two",
        "$p.one"
      ]
    },
    {
      "id": "stBsOrMain",
      "op": "logic.if",
      "args": [
        "$n.isBsOnly",
        "$p.three",
        "$n.stAbateOrFull"
      ]
    },
    {
      "id": "stNetOrZero",
      "op": "logic.if",
      "args": [
        "$n.hasTotalNet",
        "$n.stBsOrMain",
        "$p.four"
      ]
    },
    {
      "id": "statusCodeRaw",
      "op": "logic.if",
      "args": [
        "$n.hasGross",
        "$n.stNetOrZero",
        "$p.zero"
      ]
    },
    {
      "id": "statusCode",
      "op": "math.add",
      "args": [
        "$n.statusCodeRaw",
        "$p.zero"
      ]
    },
    {
      "id": "abatementThresholdRef",
      "op": "math.add",
      "args": [
        "$p.abatementThresholdCents",
        "$p.zero"
      ]
    },
    {
      "id": "iwtcMaxWeeklyRef",
      "op": "math.add",
      "args": [
        "$p.iwtcMaxWeeklyCents",
        "$p.zero"
      ]
    },
    {
      "id": "iwtcMaxAnnualRef",
      "op": "math.add",
      "args": [
        "$p.iwtcMaxAnnualCents",
        "$p.zero"
      ]
    },
    {
      "id": "bestStartWeeklyRef",
      "op": "math.add",
      "args": [
        "$p.bestStartWeeklyCents",
        "$p.zero"
      ]
    },
    {
      "id": "bestStartThresholdRef",
      "op": "math.add",
      "args": [
        "$p.bestStartThresholdCents",
        "$p.zero"
      ]
    }
  ],
  "outputs": [
    {
      "id": "totalNetAnnualCents",
      "ref": "$n.totalNetAnnualCents",
      "type": "money",
      "primary": true
    },
    {
      "id": "totalNetWeeklyCents",
      "ref": "$n.totalNetWeeklyCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalNetFortnightlyCents",
      "ref": "$n.totalNetFortnightlyCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "perCycleNetCents",
      "ref": "$n.perCycleNetCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "excessIncomeCents",
      "ref": "$n.excessIncomeCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "abatementAnnualCents",
      "ref": "$n.abatementAnnualCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "appliedAbatementCents",
      "ref": "$n.appliedAbatementCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "netWffAnnualCents",
      "ref": "$n.netWffAnnualCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "netWffWeeklyCents",
      "ref": "$n.netWffWeeklyCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "cutoffIncomeCents",
      "ref": "$n.cutoffIncomeCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "bsGrossAnnualCents",
      "ref": "$n.bsGrossAnnualCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "bsExcessIncomeCents",
      "ref": "$n.bsExcessIncomeCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "bsAbatementAnnualCents",
      "ref": "$n.bsAbatementAnnualCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "netBestStartAnnualCents",
      "ref": "$n.netBestStartAnnualCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "netBestStartWeeklyCents",
      "ref": "$n.netBestStartWeeklyCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalGrossAnnualCents",
      "ref": "$n.totalGrossAnnualCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "totalAppliedAbatementCents",
      "ref": "$n.totalAppliedAbatementCents",
      "type": "money",
      "primary": false
    },
    {
      "id": "statusCode",
      "ref": "$n.statusCode",
      "type": "integer",
      "primary": false
    },
    {
      "id": "abatementThresholdCents",
      "ref": "$n.abatementThresholdRef",
      "type": "money",
      "primary": false
    },
    {
      "id": "iwtcMaxWeeklyCents",
      "ref": "$n.iwtcMaxWeeklyRef",
      "type": "money",
      "primary": false
    },
    {
      "id": "iwtcMaxAnnualCents",
      "ref": "$n.iwtcMaxAnnualRef",
      "type": "money",
      "primary": false
    },
    {
      "id": "bestStartWeeklyCents",
      "ref": "$n.bestStartWeeklyRef",
      "type": "money",
      "primary": false
    },
    {
      "id": "bestStartThresholdCents",
      "ref": "$n.bestStartThresholdRef",
      "type": "money",
      "primary": false
    }
  ],
  "layout": {
    "blocks": [
      {
        "type": "header"
      },
      {
        "type": "quickInputs"
      },
      {
        "type": "advanced"
      },
      {
        "type": "kpi"
      },
      {
        "type": "breakdown"
      },
      {
        "type": "actions"
      },
      {
        "type": "sources"
      }
    ]
  },
  "oracles": {
    "file": "tools/oracles/index.json"
  },
  "acceptance": {
    "desktopMaxWidth": 1280,
    "mobileMinWidth": 360,
    "capabilities": [
      "amount",
      "boundary",
      "field"
    ]
  }
});
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = descriptor;
  } else {
    root.CalculatorDescriptor = descriptor;
  }
})(typeof globalThis !== 'undefined' ? globalThis : (typeof self !== 'undefined' ? self : this));
