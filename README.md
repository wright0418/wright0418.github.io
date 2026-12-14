# 奇峯 (Wright) 的個人網站｜GitHub Pages

> 從數位電路與 MCU 韌體的底層視角，走向有溫度的 AI 工具與互動創作。

本專案為 **奇峯 (Wright)** 的個人靜態網站（部署於 GitHub Pages：[https://wright0418.github.io/](https://wright0418.github.io/)），整合個人簡介、專案誌，以及多款可直接在瀏覽器點開體驗的獨立網頁遊戲與日常思考卡片工具。

---

## 網站分頁與功能

| 分頁 | 路徑 | 說明 |
| :--- | :--- | :--- |
| **個人首頁** | `index.html` | 溫潤極簡編輯風主頁，快速呈現個人定位、專長／興趣速覽與精選作品入口 |
| **關於我** | `pages/about.html` | 完整介紹專業背景（數位硬體電路、MCU 韌體、AI 工具、軟體與產品企劃）、日常興趣與聯絡方式 |
| **專案誌** | `pages/projects.html` | 系統整理個人作品脈絡、設計亮點，並預留未來硬體 × AI 實驗室展示槽位 |
| **星際遊戲大廳** | `games/index.html` | 獨立互動遊戲入口，支援側邊選單、鍵盤快捷切換與 3D 卡片視差反光 |
| **積極思考行動卡** | `apps/action-card/index.html` | 課堂共學用 52 張行動指引卡 3D 翻牌 PWA，保留實體書對照頁碼與今日專屬主牌 |
| **人生智慧行動卡** | `apps/wisdom-card/index.html` | 100 張無版權原創與經典智慧卡 PWA（蒙格思維、老子之道、佛學智慧、積極行動），支援完全離線使用 |

### 已上線的互動作品
- **星際遊戲大廳（3 / 6 可遊玩）**
  - `games/star-vanguard.html` — **星際先鋒 3D**：Three.js 3D 太空射擊遊戲，支援鍵盤、滑鼠與手機觸控拖曳。
  - `games/game-02.html` — **俄羅斯方塊：創意變形**：加入流沙塊、單格寶石與創意變形系統，支援鍵盤與手機／平板 6 鍵觸控操作。
  - `games/game-03.html` — **幾何打磚塊**：多邊形磚塊與精確幾何法線反射物理，支援鍵盤、滑鼠與觸控滑動。
  - `games/game-04.html` ～ `game-06.html` — 預留獨立遊戲槽位。
- **積極思考行動卡（Action Guidance Deck｜完全離線 PWA）**
  - 零外部框架依賴、內建正式 `manifest.webmanifest`、離線優先 Service Worker（`sw.js`）與多尺寸 PNG/SVG App 圖示。
  - 原創星芒羅盤卡背與直排手札紙卡面設計，支援原生一鍵安裝、桌面快捷鍵（`?mode=daily`）、飛航模式離線抽牌、三段字體大小切換、LINE 瀏覽器開啟提醒與鍵盤 `Enter` / `Space` / `Esc` 操控。
- **人生智慧行動卡（Life Wisdom Deck｜100 張無版權完全離線 PWA）**
  - 採用專屬「沉靜墨藍 × 暖銅金」視覺與太極圓融羅盤圖示，收錄 **查理蒙格思維模型（25 張）、老子之道（25 張）、佛學智慧（25 張）、原創積極行動（25 張）** 共 100 張無版權限制卡片。
  - 移除書本頁碼與繁瑣彈窗，改為滿版置中大字直排、純淨流派標籤、三段字體切換、LINE 內建瀏覽器提醒與獨立離線 Service Worker。

---

## 目錄結構

```text
wright0418.github.io/
├── index.html                    # 個人首頁（GitHub Pages 入口）
├── README.md                     # 專案說明文件
├── assets/                       # 全站共用靜態資源
│   ├── favicon.svg               # 「峯」字圓徽 SVG 圖示（全站 11 頁統一引用）
│   └── css/
│       └── site.css              # 溫潤極簡編輯風共用樣式系統
├── pages/                        # 個人網站靜態分頁
│   ├── about.html                # 關於我
│   └── projects.html             # 專案誌
├── games/                        # 星際遊戲大廳與獨立遊戲（自成一格）
│   ├── index.html                # 遊戲大廳主頁
│   ├── portal.css                # 遊戲大廳與預備頁樣式
│   ├── star-vanguard.html        # 遊戲 01：星際先鋒 3D
│   ├── star-vanguard.css         # 遊戲 01 樣式
│   ├── star-vanguard.js          # 遊戲 01 邏輯
│   └── game-02.html ~ game-06.html
├── apps/                         # 獨立網頁工具 / App 區
│   ├── action-card/              # 積極思考行動卡（完全離線可用 PWA）
│   │   ├── index.html            # 主程式（內建 52 張牌庫）
│   │   ├── styles.css            # 零依賴本地樣式表
│   │   ├── manifest.webmanifest  # 正式靜態 PWA Manifest
│   │   ├── sw.js                 # 離線優先 Service Worker
│   │   └── icons/                # 180 / 192 / 512 / Maskable / SVG 圖示集
│   └── wisdom-card/              # 人生智慧行動卡（100 張無版權完全離線 PWA）
│       ├── index.html            # 主程式（沉靜墨藍 × 暖銅金太極羅盤）
│       ├── cards.js              # 100 張原創與經典智慧牌庫
│       ├── styles.css            # 零依賴熟齡大字樣式表
│       ├── manifest.webmanifest  # 獨立靜態 PWA Manifest
│       ├── sw.js                 # 離線優先 Service Worker
│       └── icons/                # 太極圓融羅盤多尺寸 PNG / SVG 圖示集
└── docs/                         # 維護與交接文件
    └── HANDOFF.md
```

---

## 設計與技術特色

- **純靜態零建置**：僅使用原生 HTML / CSS / JavaScript（搭配部分 CDN 字體與函式庫），推送至 GitHub 即可直接透過 GitHub Pages 發布。
- **一致的視覺與品牌語彙**：主站採米白紙感、深墨炭字體、深松墨綠與琥珀銅金點綴；各獨立 App 與遊戲保有專屬體驗並可隨時一鍵返回首頁。
- **跨裝置與無障礙考量**：
  - 支援手機、平板與桌面 RWD 版面及 `env(safe-area-inset-bottom)` 安全區域。
  - 具備 `:focus-visible` 鍵盤焦點指示、`prefers-reduced-motion` 降動態偏好與觸控熱區最佳化。
  - 完整配置 Open Graph 分享標籤與統一 SVG Favicon。

---

## 本地預覽

無需安裝相依套件，直接於專案根目錄啟動任一本地靜態伺服器即可預覽：

```bash
# 方式一：使用 Python
python -m http.server 8000

# 方式二：使用 Node.js
npx serve .
```

啟動後於瀏覽器開啟 `http://localhost:8000/` 即可瀏覽全站。

---

## 擴充指南

### 新增一個網頁小遊戲
1. 編輯或覆寫 `games/game-04.html` ～ `game-06.html`（若資源較多，可放在同目錄獨立檔案或子資料夾）。
2. 在遊戲內加上返回大廳的相對連結 `href="index.html"` 與圖示 `<link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />`。
3. 更新 `games/index.html` 的 `GAMES` 陣列（將 `playable` 設為 `true` 並填寫標題與介紹）及頂部「上線進度」計數。

### 新增一個獨立工具 App
1. 於 `apps/` 底下新建資料夾，例如 `apps/my-tool/index.html`。
2. 頁面中可透過 `../../index.html` 返回個人首頁，並透過 `../../assets/favicon.svg` 引用全站圖示。
3. 在 `index.html` 與 `pages/projects.html` 補上該 App 的展示卡片與入口連結。

---

## 版權宣告與注意事項

### 1. 網站與原創程式碼版權
- **Copyright © 2026 奇峯 (Wright). All Rights Reserved.**
- 本網站之頁面設計、原創程式碼、互動遊戲與視覺圖示之著作權歸作者 奇峯 (Wright) 所有。歡迎技術交流與學習參考，未經書面授權請勿整站複製、重製或用於任何商業用途。
- 《人生智慧行動卡》（`apps/wisdom-card/`）收錄之 100 張卡片皆為作者原創撰寫、思維模型概念白話轉譯，或取材自公有領域古典典籍（如先秦《道德經》與傳統佛學智慧），無第三方現代書籍版權爭議，歡迎親友之間安心分享轉發。

### 2. 《積極思考行動卡》書籍引文出處與非營利聲明
- 本工具收錄之卡片金句與頁碼整理自 **曾國安 著《讓未來的你 超越 現在的自己一》、《讓未來的你 超越 現在的自己二》**。
- **著作權歸屬**：所有原著書名、頁碼與引用金句之著作權均歸屬原作者及原出版社所有。
- **非營利個人筆記性質**：本應用程式純屬個人非營利之閱讀筆記與自我成長練習工具，**非官方發行或授權出版品**，亦無任何廣告或商業營利行為，誠摯鼓勵支持並購買實體原書深入閱讀。
- **權利人聯絡與下架管道**：如原作者、出版社或相關權利人認為本工具中之引文整理有任何不妥或著作權疑慮，請來信至 [wright0418.wu@gmail.com](mailto:wright0418.wu@gmail.com)，本人將於收到通知後第一時間配合修改或下架。

### 3. 第三方開源資源致謝
- [Three.js](https://threejs.org/)（MIT License）— 用於《星際先鋒 3D》3D 場景渲染。
- [Google Fonts](https://fonts.google.com/)（SIL Open Font License）— `Noto Serif TC`、`Noto Sans TC`、`JetBrains Mono`、`Orbitron` 字體。

### 4. 一般免責聲明
- 本網站提供之靜態工具、小遊戲與閱讀筆記僅供個人學習、休閒娛樂與自我成長反思之用，不構成任何形式之專業、財務、醫療或法律建議。

---

## 聯絡方式

- **作者**：奇峯 (Wright)
- **GitHub**：[https://github.com/wright0418](https://github.com/wright0418)
- **Email**：[wright0418.wu@gmail.com](mailto:wright0418.wu@gmail.com)
