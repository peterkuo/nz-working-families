# nz-working-families 接手紀錄

## 專案規格與狀態摘要

- **資料夾與 Slug**：`nz-working-families`（`C:\projects\webApp\nz-working-families`）
- **顯示名稱**：NZ Working for Families（繁中：紐西蘭家庭補助試算 / 紐西蘭 Working for Families）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，`data-region="NZ"`（New Zealand）
- **版本標記**：`v001 · Beta`（`version.js` 為 `const RELEASE = 'v001';`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）
- **遠端發布狀態**：**尚未建倉／尚未推送** — 本機已通過全套驗收並完成乾淨 `main` 提交，登記本機 `catalog.mjs` 清單，**待「GH 發布員」單線排隊執行 `gh repo create`、推送 `main`、啟用 GitHub Pages (`https://peterkuo.github.io/nz-working-families/`) 與投遞 `directory-queue`（並於公開清單標記 `data-region="NZ"` 與 `Beta` 標籤）**。

## 施工前查核與適用條件

- **查核日期**：2026-12-27（依 `webapp-kit/AGENTS.md`、`languages.md`、`publishing.md`、`docs/TASTE.md` 核對）
- **裝置與排版**：桌面（`1280×800`）與手機直／橫向（`390×844` / `844×390`），頂部保留 `--top-gap` 與 `env(safe-area-inset-top)` 安全區間距，全互動按鈕 ≥ 44×44px，數值全面採用 `tabular-nums`。
- **語系特例（Beta 期）**：依產線規格與 `(A)` 類原則，Beta 版內文 UI 支援 `[en]`（任何不支援之瀏覽器首選語系自動回退 `en`）；`tools/directory-names.json` 已填齊全部 18 語系在地名稱並註明紐西蘭。待轉正式版（移除 `Beta`）前再補齊 18 語系 UI 並通過 5 角色黑盒假人驗貨（Persona QA）。
- **雙導流按鈕**：`#moreApps` 置於「？」彈窗底部（`#feedback` 旁），固定指向 `https://peterkuo.github.io/webApps/`；`#share` 依 R053 置於「？」彈窗頂端，守住主頁極簡。

## 預覽編號與單檔離線版

- 已執行 `node tools/icons.mjs` 與 `node tools/prepare-preview.mjs`，確認 `version.js` 為 `v001`，並產出零外部 CDN 單檔 `offline.html`（保留 `#moreApps` 與 `#feedback` 精確白名單及完整 MIT 授權）。

## 歷史版本

- 「？」→「歷史版本」按需讀取 `history/index.json`（首版為 `[]`），`tools/blocked-versions.json` 為 `[]`。

## 正式站瀏覽統計

- `site.js` 已設定 `https://taione.goatcounter.com/count`，僅於 `https://peterkuo.github.io/nz-working-families/`（含 `index.html`）線上頂層頁面可見時送出固定路徑與標題計數，排除本機預覽與離線單檔。

## 本機預覽、測試與驗收結果

- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，重建 `offline.html`）
- `node --test tools/verify.mjs`：PASS
- `node ..\webapp-kit\tools\stability-lint.mjs nz-working-families --strict`：PASS（0 error, 0 warn）
- `node ..\webapp-kit\tools\stability-smoke.mjs nz-working-families`：PASS（於併發閘門槽位保護下通過 5 關無頭瀏覽器煙霧測試）

## Wave 2 修繕紀錄（`v002`）
- 補全域 `[hidden] { display: none !important; }` 修復 `#bsLegendItem` `LIVE_HIDDEN_BUG`（R105）、`#toast` 補預設 `display: none` 與 `:popover-open` 顯示防護（R154）、單欄 Grid（`body`/`main`/`.card`/`.field`）補 `grid-template-columns: minmax(0, 1fr)`（R157）。

## 待辦與下一步

1. 由「GH 發布員」單線建倉 `peterkuo/nz-working-families`、推送 `main`、啟用 Pages 並投遞 `directory-queue`（帶 `data-region="NZ"` 與 `Beta` 標記）。
2. 待日後轉正式版時補齊 18 語系 UI 翻譯並執行 Persona QA。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:39:25.834Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nz-working-families（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nz-working-families/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nz-working-families --sync --queue` 投遞至 `webApps` 待合批收錄。
