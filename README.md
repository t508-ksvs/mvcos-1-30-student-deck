# MVCOS 1–30 核心單字｜字根字族學生自學互動簡報（獨立 GitHub Pages 版）

- **線上網站（GitHub Pages）**：https://t508-ksvs.github.io/mvcos-1-30-student-deck/
- **GitHub 倉儲**：https://github.com/t508-ksvs/mvcos-1-30-student-deck
- **續集（31–60 核心字）**：https://t508-ksvs.github.io/mvcos-student-deck/
- **單字直達範例**：`https://t508-ksvs.github.io/mvcos-1-30-student-deck/#word-8`

> **版本隔離說明**：本倉儲採「方案 A」獨立建置，與舊版 `30-core-word-student-self-study` 完全分離，確保舊版 Netlify 站台（`stirring-concha-129b10.netlify.app`）保持凍結不受覆蓋；日後所有 1–30 新版維護與更新皆於本 GitHub 倉儲進行。

## 本次升級內容（2026-12-18）

1. **4:3 核心教學圖全面換新 + 7 張最新細分圖 WebP 接入**：
   - 採用 30 張 4:3 新版核心圖（`images/01_CGdismiss_v2.webp` – `30_CGintensify_v2.webp`），修正手機版長圖裁切問題。
   - 新增 7 張細分字族圖：`#5 med・medi`、`#6 dic・dict`、`#8 sta・stat・stit`（來自 `GG_stat.png`）、`#14 circum・circ・cycl`、`#18 psych(o)`、`#29 bene-`、`#30 -ify`。
2. **自然美式人聲 + `0.9x / 0.7x` 雙速切換**：
   - 修復舊版抓到低沉語音的問題，改為優先挑選清亮自然美式語音（`Google US English` → `Microsoft Aria/Jenny/Michelle Natural` → `Samantha/Karen/Zira`，並避開 `David`），補齊 `onvoiceschanged` 與跨頁自動停音。
3. **圖詞精準聯動 + 具名頁籤**：
   - 所有多圖單字皆設定獨立 `imageLabels` 與 `imageWords`，切到哪張圖就只顯示該張圖上的發音單字。
4. **導覽與自學體驗強化**：
   - 封面新增 `1–10`、`11–20`、`21–30` 三段直達卡與進度計數，並串聯 31–60 續集。
   - `[O]` 總覽新增即時關鍵字搜尋（支援編號、英文、字根）與 `✓` 已學會標記，並提供 7 張新圖 `NEW` 捷徑直達該分頁。
   - 30 字清單新增分段篩選、🔊 分段全聽／停止與點擊英文跳回該卡；保留學生原有進度鍵 `root-deck-student-progress-v1`。

## 日後更新與維護流程

1. 先開分支修改，避免半成品直接上正式 `main`：
   ```bash
   git checkout -b feat/update-words
   ```
2. 更新 `index.html` 或新增 `.webp` 圖檔（原始 `.png` 留存 Google Drive）。
3. 執行自動化測試確認全數通過：
   ```bash
   node --test
   ```
4. 確認無誤後合併回 `main`、推送至 GitHub 並打上版本標籤（例如 `v1.1`），GitHub Pages 將自動更新。
