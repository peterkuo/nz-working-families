# NZ Working for Families

An offline-first New Zealand Working for Families (WfF) estimator for phones, tablets, and desktops. Calculate weekly, fortnightly, and annual estimates for **Family Tax Credit (FTC)**, **In-Work Tax Credit (IWTC)**, and **Best Start Tax Credit** with IRD's 27% abatement above $42,700.

> **Region Notice (`NZ`):** Applies exclusively to **New Zealand** Inland Revenue (IRD) Working for Families rates for the **2025–2026** tax year (`1 April 2025 – 31 March 2026`). Local estimate only — not official legal, tax, or financial advice.

## What it calculates (2025–2026 IRD Rates)

- **Family Tax Credit (FTC):** $7,524/year (~$144.69/week) for the eldest child and $6,130/year (~$117.88/week) for each subsequent child.
- **In-Work Tax Credit (IWTC):** $5,044/year ($97/week) for 1–3 children, plus $780/year ($15/week) for each additional child (4th+).
- **27% Abatement:** 27 cents per $1 of annual family income above **$42,700**, deducted from FTC first and then from IWTC.
- **Best Start Tax Credit:** $3,838/year (~$73.81/week) per eligible child — universal in Year 1 (under age 1), and abated at 21% above **$79,000/year** in Years 2–3 (ages 1–2).
- **Interactive Abatement Curve:** Visualizes weekly entitlement from $0 to $150,000 with exact $42,700 and $79,000 threshold markers.

## Privacy & offline use

- All calculations run 100% locally in your browser. Inputs and language preference are stored only in `localStorage`.
- On the official GitHub Pages site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page views under `/nz-working-families/` without URL parameters, fragments, or user inputs. Local previews, offline launches, and downloaded HTML files skip counting.
- Press `Ctrl+S` / `⌘S` or open **? → Download offline HTML** to save a zero-dependency single-file copy (`offline.html`) that works offline indefinitely.

## Development

Use Node.js 22.15+ or 24+ and Git from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

Public directory: [TaiOne Web Apps](https://peterkuo.github.io/webApps/)

## Author and license

Written by TaiOne. [MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
