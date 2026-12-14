# 專案交接與維護文件（AI Agent Handoff）

**專案名稱**：奇峯 (Wright) 個人 GitHub Pages 網站  
**部署性質**：純靜態網頁（GitHub Pages），無需建置工具或後端伺服器  
**最後更新**：2026-12-13

---

## 1. 專案現況與目錄架構

本專案已重構為**溫潤極簡編輯風（Warm Minimalist Editorial）個人多靜態頁網站**，主目錄僅保留入口首頁 `index.html`、`README.md` 與五個職責分明的資料夾：

```text
wright0418.github.io/
├── index.html                    # 個人首頁（精簡留白、個人速寫、專長/興趣、作品入口）
├── README.md                     # 專案對外說明文件
├── assets/                       # 全站共用資源
│   ├── favicon.svg               # 「峯」字深松墨綠＋琥珀金 SVG 圖示
│   └── css/
│       └── site.css              # 個人主站共用樣式系統（index / about / projects 共用）
├── pages/                        # 個人網站靜態分頁
│   ├── about.html                # 關於我（5 大專長、4 大興趣、個人理念、聯絡資訊）
│   └── projects.html             # 專案誌（星際遊戲大廳、積極思考行動卡、硬體×AI 預留槽）
├── games/                        # 星際遊戲大廳與所有獨立網頁遊戲
│   ├── index.html                # 星際遊戲大廳（Arcade Nexus，原根目錄 index.html）
│   ├── portal.css                # 遊戲大廳與預備頁專用樣式
│   ├── star-vanguard.html        # 遊戲 01：星際先鋒 3D（已上線）
│   ├── star-vanguard.css         # 遊戲 01 樣式（原 styles.css）
│   ├── star-vanguard.js          # 遊戲 01 邏輯（原 game.js，Three.js + Web Audio）
│   ├── game-02.html              # 遊戲 02：俄羅斯方塊：創意變形（已上線）
│   ├── game-03.html              # 遊戲 03：幾何打磚塊（已上線）
│   ├── game-04.html              # 遊戲 04：預備佔位頁
│   ├── game-05.html              # 遊戲 05：預備佔位頁
│   └── game-06.html              # 遊戲 06：預備佔位頁
├── apps/                         # 獨立網頁工具 / App 分頁
│   ├── action-card/              # 積極思考行動卡（完全離線可用 PWA）
│   │   ├── index.html            # 主頁與 52 張內建牌庫
│   │   ├── styles.css            # 零外部 CDN 依賴的本地樣式表
│   │   ├── manifest.webmanifest  # 正式靜態 PWA Manifest（含 shortcuts）
│   │   ├── sw.js                 # 離線優先 Service Worker（scope: /apps/action-card/）
│   │   └── icons/                # icon.svg、icon-192/512、maskable-512、apple-touch-icon
│   └── wisdom-card/              # 人生智慧行動卡（100 張無版權完全離線 PWA）
│       ├── index.html            # 主頁（沉靜墨藍 × 暖銅金、滿版置中大字）
│       ├── cards.js              # 100 張無版權牌庫（蒙格/老子/佛學/積極行動各 25）
│       ├── styles.css            # 零 CDN 依賴熟齡大字樣式表
│       ├── manifest.webmanifest  # 獨立靜態 PWA Manifest（theme: #1B2A41）
│       ├── sw.js                 # 離線優先 Service Worker（scope: /apps/wisdom-card/）
│       └── icons/                # 太極圓融羅盤多尺寸圖示集
└── docs/
    └── HANDOFF.md                # 本維護交接文件
```

---

## 2. 各模組職責與關鍵細節

### A. 個人主站（`index.html`、`pages/about.html`、`pages/projects.html`、`assets/css/site.css`）
- **定位與作者資訊**：奇峯 (Wright)，專長涵蓋數位硬體電路設計、MCU 韌體設計、AI 工具應用與自動化、軟體工程與產品企劃；興趣為閱讀與自我成長、小遊戲與互動實驗、電子 DIY / Maker 自造、探索新科技與 AI 玩具。
- **聯絡資訊**：GitHub（`https://github.com/wright0418`）與 Email（`wright0418.wu@gmail.com`）。
- **共用導覽列**：首頁 / 關於我 / 專案誌 / 遊戲大廳 / 行動卡（手機版自動換行不裁切）。
- **無障礙與 RWD**：
  - 具備 `:focus-visible` 焦點外框與 `@media (prefers-reduced-motion: reduce)` 降動態支援。
  - `@media (pointer: coarse)` 確保觸控點擊熱區 >= 40–42px，頁尾含 `env(safe-area-inset-bottom)` 補償。
  - `about.html` 5 張能力卡於桌機雙欄下使用 `.capability-item:last-child:nth-child(odd) { grid-column: 1 / -1; }` 平衡收尾。

### B. 星際遊戲大廳與子遊戲（`games/`）
- `games/index.html` 頂部導覽含「← 返回首頁」（`../index.html`），純觸控裝置下自動隱藏底部鍵盤快捷提示（`.quick-hints`）。
- 所有子遊戲（`star-vanguard.html`、`game-02.html` ～ `game-06.html`）返回大廳路徑統一指向同層 `index.html`，圖示皆引用 `../assets/favicon.svg`。
- **遊戲 01～03 皆已支援鍵盤與手機觸控**：
  - `star-vanguard.html`：支援鍵盤、滑鼠與觸控拖曳（含手指偏移抬升 `touchLiftY`）。
  - `game-02.html`：支援鍵盤與手機／平板 6 鍵觸控操作列（左移、旋轉、右移、緩降、直落、創意變形），含 `touch-action: manipulation`。
  - `game-03.html`：支援鍵盤、滑鼠與觸控拖曳（含 `touch-action: none`）。

### C. 積極思考行動卡（`apps/action-card/`｜完全離線可用 PWA）
- **零外部框架依賴**：已完全移除 `cdn.tailwindcss.com` 改用本地靜態 `styles.css`，搭配正式 `manifest.webmanifest`、多尺寸 PNG/SVG 圖示與離線優先 `sw.js`（`scope: ./`）。
- **離線與更新機制**：`sw.js` 預快取全部 App Shell 資源並獨立快取 Google Fonts；離線時可完整抽牌、查看指南並透過 `localStorage` 保存勾選進度；更新版本時只要遞增 `sw.js` 的 `APP_CACHE` 版本號，前端會自動顯示「立即更新」提示條。
- **安裝與操控體驗**：支援 `beforeinstallprompt` 原生一鍵安裝、PWA 桌面捷徑（`?mode=daily` 直達今日主牌）、鍵盤 `Enter`/`Space`/`Esc` 操控、矮螢幕適配與 `env(safe-area-inset-bottom)` 安全區。

### D. 人生智慧行動卡（`apps/wisdom-card/`｜100 張無版權完全離線 PWA）
- **定位與牌庫**：獨立無版權原創分頁，內建 `cards.js` 共 100 張牌（蒙格思維、老子之道、佛學智慧、積極行動各 25 張），完全移除書本頁碼、書名與版權彈窗。
- **獨立識別與隔離**：採「沉靜墨藍 `#1B2A41` × 暖銅金 `#C8963E`」配色與太極圓融羅盤圖示；`sw.js`（`wisdom-card-shell-v1`）與 `localStorage` 鍵名（`wisdom_card_*`、`wisdom_daily_card_v1_*`）皆與 `action-card` 徹底隔離。
- **熟齡友善排版**：拿掉左欄後改為頂部流派標籤＋全幅置中直排大字（24px/26px/28px），支援 LINE 瀏覽器提醒與一鍵複製網址。

---

## 3. 完成度與驗證狀態

| 項目 | 狀態 | 備註 |
| :--- | :---: | :--- |
| 個人主頁與多靜態分頁架構 | ✅ 已完成 | `index.html`、`pages/about.html`、`pages/projects.html` |
| 目錄分層重構與路徑遷移 | ✅ 已完成 | 66 處本地 `href`/`src` 與 JS 路徑全數驗證 0 斷連 |
| 全站 SVG Favicon 與 OG Meta | ✅ 已完成 | 11/11 HTML 頁面統一掛載 `assets/favicon.svg` |
| 跨裝置 RWD 與觸控／鍵盤審查 | ✅ 已完成 | 已修正行動卡縮放/鍵盤/安全區與 game-02 觸控列 |
| 遊戲 04～06 實作 | ⏳ 待開發 | 目前保留預備頁，可隨時替換上線 |
| 未來硬體 × AI 實驗專案 | ⏳ 規劃中 | 已於 `pages/projects.html` 預留 `PROJECT 03` 展示位 |

---

## 4. 後續維護與擴充規範

1. **新增遊戲（Slot 04～06）**：
   - 編輯對應的 `games/game-04.html` ～ `games/game-06.html`。
   - 返回大廳請連至 `index.html`；Favicon 請引用 `../assets/favicon.svg`。
   - 更新 `games/index.html` 的 `GAMES` 陣列與頂部「上線進度」，並同步更新 `index.html` 與 `pages/projects.html` 的遊戲數量文案。
2. **新增獨立工具 App**：
   - 於 `apps/<app-name>/index.html` 建立獨立目錄。
   - 返回首頁連至 `../../index.html`；Favicon 引用 `../../assets/favicon.svg`。
   - 於 `index.html` 與 `pages/projects.html` 補上展示卡與導覽入口。
3. **修改全站共用導覽列或頁尾**：
   - 因屬純靜態 HTML 無模板引擎，調整導覽列項目或聯絡資訊時需同步更新 `index.html`、`pages/about.html`、`pages/projects.html` 三個檔案。
