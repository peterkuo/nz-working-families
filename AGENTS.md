# nz-working-families 專案規則

此為獨立的 GitHub Pages Web App。先讀共用庫 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。本專案的具體例外優先。用繁體中文溝通。

## 專案分類與適用地區

- **分類**：**(A) 類硬法規／硬格式地區限定 App**
- **地區代碼**：`NZ`（New Zealand / 紐西蘭），公開清單標記 `data-region="NZ"`。
- **語系特例**：Beta 版（`v001 · Beta`）介面語系僅提供英文 `en`，瀏覽器首選語系不支援時自動回退至 `en`；`tools/directory-names.json` 仍維持全 18 語系在地名稱並註明 New Zealand / 紐西蘭；待日後轉正式版（移除 `Beta`）前依 `languages.md` 補齊 18 語系 UI 翻譯並通過 Persona QA。

## 本專案核心規格與紅線

- **法規基準（2025–2026）**：紐西蘭 Inland Revenue (IRD) Working for Families Tax Credits（1 April 2025 – 31 March 2026，IR271）：
  - Family Tax Credit (FTC)：長子 `$7,524/yr`（約 `$144.69/wk`）、次子起每人 `$6,130/yr`（約 `$117.88/wk`）。
  - In-Work Tax Credit (IWTC)：1–3 名子女 `$5,044/yr`（`$97/wk`）、第 4 名起每人 `+$780/yr`（`+$15/wk`）；須符合在職工時且未領取主津貼條件。
  - 27% 遞減門檻（Abatement）：家庭年所得超過 `$42,700` 部分按 `27%` 遞減，先扣減 FTC，餘額再扣減 IWTC。
  - Best Start Tax Credit：每名符合年齡子女 `$3,838/yr`（約 `$73.81/wk`）；未滿 1 歲（第 1 年）免所得審查，1–2 歲（第 2–3 年）年所得超過 `$79,000` 部分按 `21%` 遞減。
- **雙導流按鈕**：`#moreApps` 固定放「？」彈窗底部指向 `https://peterkuo.github.io/webApps/`（絕不放主頁）；`#share` 依 R053 放「？」彈窗頂端。
- **版號與發表標記**：`version.js` 為三位數版號（首版 `v001`），頁首低調顯示 `v001 · Beta by TaiOne`。

## 開發與驗收指令

```powershell
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node ..\webapp-kit\tools\stability-lint.mjs nz-working-families --strict
```
