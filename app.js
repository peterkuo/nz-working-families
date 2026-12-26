'use strict';

const el = id => document.getElementById(id);
const storageKey = 'nz-working-families.language';
const stateKey = 'nz-working-families.state.v1';
const language = el('language');
const dialog = document.querySelector('dialog');
const toast = el('toast');
const toastText = el('toastText');
const undoBtn = el('undoBtn');

const DEFAULT_STATE = Object.freeze({
  schemaVersion: 1,
  familyIncome: 55000,
  children: 1,
  bsUnder1: 0,
  bsAge1to2: 0,
  inPaidWork: true
});

let state = loadState();
let lastUndoSnapshot = null;
let toastTimer = 0;

function showToast(message, options = {}) {
  if (!toast || !toastText) return;
  const durationMs = options.durationMs ?? 1800;
  clearTimeout(toastTimer);
  toastText.textContent = String(message ?? '');
  if (options.canUndo && undoBtn) {
    undoBtn.hidden = false;
    toast.classList.add('has-action');
  } else if (undoBtn) {
    undoBtn.hidden = true;
    toast.classList.remove('has-action');
  }
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show', 'has-action');
    if (undoBtn) undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function loadState() {
  try {
    const raw = localStorage.getItem(stateKey);
    if (!raw) return normalizeConfig(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return normalizeConfig(DEFAULT_STATE);
    return normalizeConfig(parsed);
  } catch {
    return normalizeConfig(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify({ ...state, schemaVersion: 1 }));
  } catch {
    // Ignore storage quota or private browsing errors gracefully.
  }
}

let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}
el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function fmtMoney(amount, decimals = 0) {
  return '$' + Number(amount).toLocaleString('en-NZ', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id]);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const moreApps = el('moreApps');
  if (moreApps) moreApps.setAttribute('aria-label', t.moreAppsAria);
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'nz-working-families', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  render();
}

function renderChart(curve, t) {
  const svg = el('abateSvg');
  if (!svg) return;
  const { points, current } = curve;
  const W = 640;
  const H = 224;
  const pad = { top: 18, right: 20, bottom: 32, left: 54 };
  const plotW = W - pad.left - pad.right;
  const plotH = H - pad.top - pad.bottom;

  const maxWeekly = Math.max(200, ...points.map(p => p.totalWeekly), current.totalWeekly) * 1.1;
  const xOf = inc => pad.left + ((Math.min(CHART_MAX, Math.max(CHART_MIN, inc)) - CHART_MIN) / (CHART_MAX - CHART_MIN)) * plotW;
  const yOf = wk => pad.top + plotH - (Math.max(0, wk) / maxWeekly) * plotH;

  const ns = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs = {}) => {
    const n = document.createElementNS(ns, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
    return n;
  };
  svg.replaceChildren();

  // Horizontal grid lines
  const gridSteps = 4;
  for (let i = 0; i <= gridSteps; i++) {
    const val = (maxWeekly * i) / gridSteps;
    const y = yOf(val);
    svg.append(make('line', {
      x1: pad.left, y1: y.toFixed(1), x2: W - pad.right, y2: y.toFixed(1),
      stroke: '#e2e0d5', 'stroke-width': 1
    }));
    const lbl = make('text', {
      x: pad.left - 8, y: (y + 4).toFixed(1),
      'text-anchor': 'end', fill: '#5b665e', 'font-size': 11
    });
    lbl.textContent = '$' + Math.round(val);
    svg.append(lbl);
  }

  // X-axis ticks
  for (const inc of [0, 42700, 79000, 115000, 150000]) {
    const x = xOf(inc);
    const lbl = make('text', {
      x: x.toFixed(1), y: H - 10,
      'text-anchor': 'middle', fill: '#5b665e', 'font-size': 11
    });
    lbl.textContent = inc === 0 ? '$0' : '$' + (inc / 1000).toFixed(inc % 1000 ? 1 : 0) + 'k';
    svg.append(lbl);
  }

  // $42.7k threshold vertical dashed line
  const tx = xOf(WFF_RATES_2025_2026.abatementThreshold);
  svg.append(make('line', {
    x1: tx.toFixed(1), y1: pad.top, x2: tx.toFixed(1), y2: pad.top + plotH,
    stroke: '#9a5b13', 'stroke-width': 1.5, 'stroke-dasharray': '4 4'
  }));

  // $79k Best Start threshold vertical dashed line (when Year 2-3 Best Start selected)
  if (current.config.bsAge1to2 > 0) {
    const bx = xOf(WFF_RATES_2025_2026.bestStartThreshold);
    svg.append(make('line', {
      x1: bx.toFixed(1), y1: pad.top, x2: bx.toFixed(1), y2: pad.top + plotH,
      stroke: '#5a6d8a', 'stroke-width': 1.5, 'stroke-dasharray': '4 4'
    }));
  }

  // Area & line path
  if (points.length > 1) {
    const linePts = points.map(p => `${xOf(p.income).toFixed(1)},${yOf(p.totalWeekly).toFixed(1)}`);
    const areaD = `M ${xOf(points[0].income).toFixed(1)},${(pad.top + plotH).toFixed(1)} L ${linePts.join(' L ')} L ${xOf(points.at(-1).income).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;
    svg.append(make('path', { d: areaD, fill: '#245343', 'fill-opacity': '0.12' }));
    svg.append(make('polyline', {
      points: linePts.join(' '),
      fill: 'none', stroke: '#245343', 'stroke-width': 2.5,
      'stroke-linecap': 'round', 'stroke-linejoin': 'round'
    }));
  }

  // Current income marker
  const cx = xOf(current.config.familyIncome);
  const cy = yOf(current.totalWeekly);
  svg.append(make('circle', {
    cx: cx.toFixed(1), cy: cy.toFixed(1), r: 5.5,
    fill: '#d4a23f', stroke: '#fffef9', 'stroke-width': 2
  }));

  const bsLegend = el('bsLegendItem');
  if (bsLegend) bsLegend.hidden = current.config.bsAge1to2 === 0;
  svg.setAttribute('aria-label', `${t.chartTitle}: ${fmtMoney(current.totalWeekly, 2)} ${t.perWeek}`);
}

function render() {
  const t = messages[currentLang()];
  const res = evaluateWorkingForFamilies(state);
  const curve = computeAbatementCurve(state);

  const statusMap = {
    full: t.statusFull,
    abating: t.statusAbating,
    beststart: t.statusBestStart,
    zero: t.statusZero,
    none: t.statusNone
  };
  const pill = el('statusPill');
  pill.dataset.status = res.status;
  pill.textContent = statusMap[res.status] || t.statusAbating;

  el('weeklyValue').textContent = fmtMoney(res.totalWeekly, 2);
  el('annualValue').textContent = `${fmtMoney(res.totalAnnual, 0)} ${t.perYear}`;
  el('fortnightValue').textContent = `${fmtMoney(res.totalFortnightly, 2)} ${t.perFortnight}`;

  el('ftcVal').textContent = `${fmtMoney(res.ftcWeekly, 2)} ${t.perWeek}`;
  el('ftcSub').textContent = `${fmtMoney(res.ftcAnnual, 0)} ${t.perYear}`;
  el('iwtcVal').textContent = `${fmtMoney(res.iwtcWeekly, 2)} ${t.perWeek}`;
  el('iwtcSub').textContent = `${fmtMoney(res.iwtcAnnual, 0)} ${t.perYear}`;
  el('bsVal').textContent = `${fmtMoney(res.bsWeekly, 2)} ${t.perWeek}`;
  el('bsSub').textContent = `${fmtMoney(res.bsAnnual, 0)} ${t.perYear}`;
  el('abateVal').textContent = `−${fmtMoney(res.totalAbatementAnnual, 0)} ${t.perYear}`;
  el('cutoffSub').textContent = (res.ftcFullAnnual + res.iwtcFullAnnual) > 0
    ? `${t.cutoffLabel} ${fmtMoney(res.mainCutoffIncome, 0)}`
    : '';

  const incomeInput = el('income');
  if (document.activeElement !== incomeInput) incomeInput.value = String(state.familyIncome);
  el('incomeRange').value = String(Math.min(150000, state.familyIncome));

  el('childrenVal').textContent = String(state.children);
  el('bsUnder1Val').textContent = String(state.bsUnder1);
  el('bsAge1to2Val').textContent = String(state.bsAge1to2);

  el('childrenDown').disabled = state.children <= 0;
  el('childrenUp').disabled = state.children >= 10;
  el('bsUnder1Down').disabled = state.bsUnder1 <= 0;
  el('bsUnder1Up').disabled = (state.bsUnder1 + state.bsAge1to2) >= state.children;
  el('bsAge1to2Down').disabled = state.bsAge1to2 <= 0;
  el('bsAge1to2Up').disabled = (state.bsUnder1 + state.bsAge1to2) >= state.children;

  for (const btn of document.querySelectorAll('.mode-btn')) {
    const active = (btn.dataset.iwtc === 'yes') === state.inPaidWork;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  }

  renderChart(curve, t);
}

function updateState(patch) {
  state = normalizeConfig({ ...state, ...patch });
  saveState();
  render();
}

language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => dialog.showModal();

const shareBtn = el('share');
if (shareBtn) {
  shareBtn.onclick = async () => {
    const t = messages[currentLang()];
    const url = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : '';
    const title = document.title;
    const summary = url ? `${title} — ${url}` : title;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(url ? { title, text: title, url } : { title, text: title });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(summary);
        showToast(t.shareCopied);
        return;
      } catch {}
    }
    try {
      const area = document.createElement('textarea');
      area.value = summary;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.append(area);
      area.select();
      const ok = document.execCommand('copy');
      area.remove();
      showToast(ok ? t.shareCopied : t.shareFailed);
    } catch {
      showToast(t.shareFailed);
    }
  };
}

el('incomeDown').onclick = () => updateState({ familyIncome: Math.max(0, state.familyIncome - 5000) });
el('incomeUp').onclick = () => updateState({ familyIncome: Math.min(250000, state.familyIncome + 5000) });
el('income').oninput = e => {
  const n = Number(e.target.value);
  if (Number.isFinite(n)) updateState({ familyIncome: n });
};
el('income').onblur = () => { el('income').value = String(state.familyIncome); };
el('incomeRange').oninput = e => updateState({ familyIncome: Number(e.target.value) });

el('childrenDown').onclick = () => updateState({ children: state.children - 1 });
el('childrenUp').onclick = () => updateState({ children: state.children + 1 });
el('bsUnder1Down').onclick = () => updateState({ bsUnder1: state.bsUnder1 - 1 });
el('bsUnder1Up').onclick = () => updateState({ bsUnder1: state.bsUnder1 + 1 });
el('bsAge1to2Down').onclick = () => updateState({ bsAge1to2: state.bsAge1to2 - 1 });
el('bsAge1to2Up').onclick = () => updateState({ bsAge1to2: state.bsAge1to2 + 1 });

for (const btn of document.querySelectorAll('.mode-btn')) {
  btn.onclick = () => updateState({ inPaidWork: btn.dataset.iwtc === 'yes' });
}

el('copySummary').onclick = async () => {
  const t = messages[currentLang()];
  const res = evaluateWorkingForFamilies(state);
  const lines = [
    `${t.appTitle} (IRD 2025–2026)`,
    `Family income: ${fmtMoney(state.familyIncome)}/yr | Children: ${state.children} (Under 1: ${state.bsUnder1}, Age 1–2: ${state.bsAge1to2})`,
    `Total: ${fmtMoney(res.totalWeekly, 2)}/wk (${fmtMoney(res.totalAnnual, 0)}/yr)`,
    `- ${t.ftcLabel}: ${fmtMoney(res.ftcWeekly, 2)}/wk (${fmtMoney(res.ftcAnnual, 0)}/yr)`,
    `- ${t.iwtcLabel}: ${fmtMoney(res.iwtcWeekly, 2)}/wk (${fmtMoney(res.iwtcAnnual, 0)}/yr)`,
    `- ${t.bsLabel}: ${fmtMoney(res.bsWeekly, 2)}/wk (${fmtMoney(res.bsAnnual, 0)}/yr)`,
    `- ${t.abatementLabel}: −${fmtMoney(res.totalAbatementAnnual, 0)}/yr`
  ];
  const text = lines.join('\n');
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      showToast(t.copied);
      return;
    } catch {}
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    showToast(ok ? t.copied : t.copyFallback);
  } catch {
    showToast(t.copyFallback);
  }
};

el('resetBtn').onclick = () => {
  const t = messages[currentLang()];
  lastUndoSnapshot = { ...state };
  updateState(DEFAULT_STATE);
  showToast(t.resetDone, { canUndo: true, durationMs: 3600 });
};

if (undoBtn) {
  undoBtn.onclick = () => {
    if (!lastUndoSnapshot) return;
    updateState(lastUndoSnapshot);
    lastUndoSnapshot = null;
    toast.classList.remove('show', 'has-action');
    undoBtn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  };
}

translate();
