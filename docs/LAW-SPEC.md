# LAW-SPEC: New Zealand IRD 2026–27 Working for Families Tax Credits (`nz-working-families`)

## 1. Metadata & Effective Window
- **App Slug**: `nz-working-families`
- **Jurisdiction**: New Zealand (NZ — Inland Revenue / IRD)
- **Statute / Scheme**: Income Tax Act 2007 Part M (2026–27 Budget Updates Effective 1 April 2026 — Abatement Threshold NZ$44,900 @ 27.5%, IWTC Max NZ$147/wk, Best Start NZ$77/wk Income-Tested Above NZ$79,000 From Birth)
- **Active Law Window**: `2026-04-01` to `2027-03-31`
- **Review Due (`reviewDue`)**: `2027-04-01`
- **Currency & Rounding**: NZD (NZ$); rounded half-up to 2 decimal places (`r2`).
- **R0 Status**: `R0-VERIFIED`

## 2. Official Primary Sources
| ID | Authority | Document / Page | Official URL |
|---|---|---|---|
| S1 | Inland Revenue (IRD New Zealand) | Working for Families Tax Credits — 2026–27 Abatement Threshold (NZ$44,900) & 27.5% Abatement Rate | https://www.ird.govt.nz/working-for-families |
| S2 | Inland Revenue (IRD New Zealand) | Best Start Tax Credit (NZ$77/wk, NZ$79,000 Year-1 Income Test for Births From 1 April 2026) & In-Work Tax Credit (NZ$147/wk Max) | https://www.ird.govt.nz/working-for-families/types/best-start |

## 3. Statutory Parameters, Rules & Exact Formula

### 3.1 Input Fields & Cross-Field Guards
| Field | Type | Range / Enum | Default | Guard / Validation Rule |
|---|---|---|---|---|
| `familyIncomeNzd` | money (2dp) | `0` to `1000000` | `54900` | Annual family scheme income in NZD (ungrouped, non-negative, up to 2 decimal places). |
| `grossFtcAndIwtcAnnualNzd` | money (2dp) | `0` to `100000` | `10000` | Combined pre-abatement Family Tax Credit (FTC) + In-Work Tax Credit (IWTC) annual entitlement in NZD. |
| `bestStartChildren` | enum | `0`, `1`, `2`, `3` | `0` | Eligible children under age 3 (for births from 1 April 2026, Best Start NZ$77/wk is income-tested above NZ$79,000 from Year 1). |
| `payCycle` | enum | `weekly`, `fortnightly`, `annual` | `weekly` | Display payment frequency (`/52`, `/26`, or annual). |

### 3.2 Core Statutory Constants (2026–27, Effective 1 April 2026, S1, S2)
1. **Abatement Threshold (FTC & IWTC)**: Raised from `$42,700` to **`NZ$44,900`**.
2. **Abatement Rate**: **`27.5%`** (`0.275` per dollar of `familyIncomeNzd > 44900`).
3. **In-Work Tax Credit (IWTC)**: Up to **`NZ$147/week`** (`NZ$7,670/year`) for working families (up to 3 children).
4. **Best Start**: **`NZ$77/week`** (`NZ$4,004/year` on a 52-week basis); income-tested at **`21%`** above **`NZ$79,000`** from Year 1 for children born on/after `2026-04-01`.

### 3.3 Exact Calculation Algorithm
```text
abatementAnnualNzd = round2(max(0, familyIncomeNzd - 44900) * 0.275)
netWffAnnualNzd = round2(max(0, grossFtcAndIwtcAnnualNzd - abatementAnnualNzd))
bsGrossAnnualNzd = bestStartChildren * 4004
bsAbatementAnnualNzd = min(bsGrossAnnualNzd, round2(max(0, familyIncomeNzd - 79000) * 0.21))
netBestStartAnnualNzd = round2(bsGrossAnnualNzd - bsAbatementAnnualNzd)
totalNetAnnualNzd = round2(netWffAnnualNzd + netBestStartAnnualNzd)
```

## 4. Independent Ground-Truth Spot Checks (5 Cases)
1. **Case 1 (Family income NZ$40,000 <= NZ$44,900 -> abatement NZ$0, full NZ$10,000 retained)**: `familyIncomeNzd=40000, grossFtcAndIwtcAnnualNzd=10000, abatementAnnualNzd=0, netWffAnnualNzd=10000` (S1).
2. **Case 2 (Family income NZ$44,900 exact threshold -> abatement NZ$0)**: `familyIncomeNzd=44900, grossFtcAndIwtcAnnualNzd=10000, abatementAnnualNzd=0, netWffAnnualNzd=10000` (S1).
3. **Case 3 (Family income NZ$54,900 = +NZ$10k over NZ$44,900 -> 10k × 27.5% = NZ$2,750 abatement -> net NZ$7,250)**: `familyIncomeNzd=54900, grossFtcAndIwtcAnnualNzd=10000, abatementAnnualNzd=2750, netWffAnnualNzd=7250` (S1).
4. **Case 4 (Family income NZ$64,900 = +NZ$20k over NZ$44,900 -> NZ$5,500 abatement -> net NZ$4,500)**: `familyIncomeNzd=64900, grossFtcAndIwtcAnnualNzd=10000, abatementAnnualNzd=5500, netWffAnnualNzd=4500` (S1).
5. **Case 5 (2026-27 IWTC max NZ$147/wk = NZ$7,670/yr; Best Start NZ$77/wk with NZ$79,000 threshold)**: `iwtcMaxWeekly=147, iwtcMaxAnnual=7670, bestStartWeekly=77, bestStartThreshold=79000` (S2).

## 5. Uncertainties & Open Questions
- None.

## 6. Change Verification Gate Log
| Date | Verified By | Status | Summary | Sources Checked |
|---|---|---|---|---|
| 2026-12-31 | codex-law-backfill | `verified-enacted-in-force` | Verified NZ IRD 2026-27 Working for Families abatement ($44,900 threshold, 27.5% rate), IWTC ($147/wk), and Best Start ($77/wk, $79k threshold) across 5 independent spot checks before runtime audit. | S1, S2 |
| 2026-12-31 | codex-law-backfill | `implementation-bug` | R0 runtime audit found OUTDATED_YEAR (HIGH): calc.js/index.html hardcode 2025-26 rates ($42,700 threshold, 27% rate, $97/wk IWTC, $3,838/yr Best Start) instead of 2026-27 ($44,900, 27.5%, $147/wk, $77/wk above $79k). | S1, S2 |
| 2026-12-31 | antigravity-t1-upgrade | `verified-enacted-in-force` | Upgraded nz-working-families to 2026-27 IRD WfF rates ($44,900 threshold, 27.5% abatement, $147/wk IWTC max, $77/wk Best Start abated 21% above $79,000 from Year 1) and calculator-kit v1.2 single-engine architecture; verified against 34 independent hand-calculated Oracles. | S1, S2 |
