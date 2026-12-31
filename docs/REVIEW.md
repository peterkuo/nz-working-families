# 產品評審報告 — `nz-working-families`（NZ Working for Families）

- **評審日期**：2026-12-27（多觀點產品評審團 2.0 · 批次 B6-B）
- **綜合評分**：**76 / 100**（🟠 需重點修繕｜實機抓到 `LIVE_HIDDEN_BUG` 真實違規）
- **地區與版本**：`data-region="NZ"`（硬法規地區限定，UI `[en]`、`v001 · Beta`）

## 五維評分

| 構面 | 分數 | 評語 |
|---|---:|---|
| 價值與痛點契合 | 91 | 涵蓋 FTC / IWTC / Best Start 與 $42.7k (27%) / $79k (21%) 遞減轉折點精準曲線，功能實用 |
| 視覺品味與克制 | 86 | 整體紙面排版與指標卡乾淨，但被隱藏圖例洩漏破壞畫面準確性 |
| 跨端版面與實機體驗 | 72 | **雙端皆出現 `hidViol=1` 真實破版**：預設無幼兒（Under age 1 = 0）時，設了 `hidden` 的 `#bsLegendItem`（`$79k Best Start` 圖例）仍強制顯示 |
| 技術體質與離線隱私 | 66 | 缺全域 R105 `[hidden] { display: none !important; }` 被 `.leg-item { display: flex }` 覆寫導致實機邏輯失真 |
| 雙導流與規範合規 | 91 | `#moreApps` 放「？」底部、`#share` 放「？」頂端，2025–2026 IRD 常數說明清楚 |

## 底線核查（R105 / R110 / R042）
- **R105**：❌ **LIVE 違規（`hidViol=1`）** — `SPAN#bsLegendItem.leg-item` 帶有 `hidden` 屬性但 `display: flex` 蓋過預設 `display: none`，於桌機與手機實機皆洩漏顯示。
- **R110 / R042**：✅ `#moreApps` 放「？」底部、`#share` 放「？」頂端。
- **尊重 `KNOWLEDGE.md`**：尊重 2025–2026 年額 ÷ 52 與 IR271 取整差異說明，以及 SVG 關鍵轉折點插點法。

## 實機截圖觀察（Desktop 1280×800 / Mobile 390×844）
- **桌機**：底部圖表圖例在 `Under age 1 = 0`、`Age 1-2 = 0` 狀態下仍顯示橘點 `$79k Best Start`（即 `LIVE_HIDDEN_BUG`）。
- **手機**：上方卡片與步進器整齊，但同樣存在 `#bsLegendItem` 洩漏與單語頂列 `hdrH=97`。

## Top 3 高槓桿優化建議
1. **立即修復 R105（最高優先）**：在 `style.css` 補上全域 `[hidden] { display: none !important; }`，即可瞬間消除 `#bsLegendItem` 洩漏並使評分回升至 90 左右。
2. **精簡單語頂列**：Beta 單語期隱藏 `#language` 下拉釋放手機首屏。
3. **回歸驗證**：修復後重跑探針確認 `hidViol=0` 再評轉正。
