'use strict';

// (A)-class New Zealand-specific app: UI supports English (en).
// Any unsupported primary browser language falls back to English per webapp-kit/languages.md.
const messages = {
  "en": {
    "name": "English",
    "appTitle": "NZ Working for Families",
    "regionBadge": "NZ Only",
    "language": "Language",
    "auto": "Automatic",
    "help": "Help & Rules",
    "close": "Close",
    "heroLabel": "Estimated Working for Families",
    "perWeek": "/ wk",
    "perYear": "/ yr",
    "perFortnight": "/ fn",
    "statusFull": "Full entitlement (below $42,700)",
    "statusAbating": "Abating at 27¢ per $1",
    "statusBestStart": "Best Start only",
    "statusZero": "Abated to $0",
    "statusNone": "Add a dependent child",
    "ftcLabel": "Family Tax Credit",
    "iwtcLabel": "In-Work Tax Credit",
    "bsLabel": "Best Start",
    "abatementLabel": "Total abatement",
    "incomeLabel": "Annual family income (NZD, before tax)",
    "incomeHint": "27% abatement begins above $42,700/yr",
    "childrenLabel": "Dependent children",
    "bsUnder1Label": "Under age 1 (Year 1)",
    "bsAge1to2Label": "Age 1–2 (Years 2–3)",
    "iwtcModeLabel": "In-Work Tax Credit eligibility",
    "iwtcYes": "In paid work (30h+ couple / 20h+ sole)",
    "iwtcNo": "Not in qualifying work / main benefit",
    "chartTitle": "Entitlement vs. Family Income ($0–$150k)",
    "chartLegendTotal": "Weekly WFF",
    "chartLegendThreshold": "$42.7k threshold",
    "chartLegendBs": "$79k Best Start",
    "cutoffLabel": "FTC + IWTC reaches $0 at",
    "copySummary": "Copy summary",
    "reset": "Reset",
    "copied": "Summary copied to clipboard.",
    "copyFallback": "Copy failed. Please select and copy from screen.",
    "resetDone": "Inputs reset.",
    "undo": "Undo",
    "disclaimerShort": "Local estimate only (NZ IRD 2025–2026 rates). Not official legal, tax, or financial advice.",
    "regionHeading": "Applicable Region & 2025–2026 IRD Rates",
    "regionNotice": "Designed for New Zealand (NZ) residents only using Inland Revenue (IRD) Working for Families rates effective 1 April 2025 – 31 March 2026 (IR271): Family Tax Credit $7,524/yr ($144.69/wk) for eldest child and $6,130/yr ($117.88/wk) per subsequent child; In-Work Tax Credit $5,044/yr ($97/wk) for 1–3 children plus $780/yr ($15/wk) each from the 4th child; 27% abatement above $42,700/yr (reducing FTC first, then IWTC); Best Start $3,838/yr ($73.81/wk) universal in Year 1 and abated at 21% above $79,000/yr in Years 2–3.",
    "disclaimerDetail": "Local estimate only — not official legal, tax, or financial advice. Excludes Minimum Family Tax Credit and Accommodation Supplement. Official IRD weekly payment tables (IR271) use whole-dollar rounding and depend on exact days in care and shared-care splits.",
    "pastTitle": "Version history",
    "pastCurrent": "Current version",
    "pastHint": "Open a fixed version in a new tab with separate settings, or download its HTML file. Your current app stays unchanged.",
    "openPast": "Open",
    "savePast": "Download",
    "pastAll": "Show all versions",
    "pastLoading": "Loading…",
    "pastEmpty": "No earlier versions available.",
    "pastUnavailable": "Connect to the internet and reopen version history to retry.",
    "installApple": "In Safari, tap Share → Add to Home Screen → Add.",
    "installAndroid": "In Chrome, open the ⋮ menu and choose Install or Add to Home screen. Follow the prompts.",
    "download": "Download offline HTML",
    "browserUpdates": "Your browser checks for updates when you open this page.",
    "updates": "To update this installed app, select “Check for updates and install”. The new version takes effect next time you open it.",
    "downloadHelp": "Save the current version as an offline HTML file. This does not update the installed app. Download again for a newer version.",
    "fixedVersion": "The HTML file never updates itself, even online. Download it again for a newer version.",
    "author": "TaiOne sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.",
    "feedback": "Report issue / suggestion / wish",
    "moreApps": "More apps by TaiOne ↗",
    "moreAppsAria": "More apps by TaiOne (opens in a new tab)",
    "share": "Share",
    "shareCopied": "Link copied.",
    "shareFailed": "Unable to share or copy the link.",
    "clear": "Clear",
    "checkUpdate": "Check for updates and install",
    "checking": "Checking…",
    "latest": "Already up to date.",
    "updated": "Update saved. It will apply next time you open the app.",
    "updateFailed": "Update failed. Try again when online."
  }
};

function matchLanguage(tag) {
  if (!tag) return;
  const [base] = String(tag).toLowerCase().replaceAll('_', '-').split('-');
  if (Object.hasOwn(messages, base)) return base;
}

function detectLanguage(preferences, language) {
  const primary = preferences?.[0] || language;
  return matchLanguage(primary) || 'en';
}

if (typeof module !== 'undefined') module.exports = { messages, matchLanguage, detectLanguage };
