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
| **積極思考行動卡** | `apps/action-card/index.html` | 收錄 52 張行動指引卡的 3D 翻牌靜態 App，支援今日專屬主牌與反思行動指南 |

### 已上線的互動作品
- **星際遊戲大廳（3 / 6 可遊玩）**
  - `games/star-vanguard.html` — **星際先鋒 3D**：Three.js 3D 太空射擊遊戲，支援鍵盤、滑鼠與手機觸控拖曳。
  - `games/game-02.html` — **俄羅斯方塊：創意變形**：加入流沙塊、單格寶石與創意變形系統，支援鍵盤與手機／平板 6 鍵觸控操作。
  - `games/game-03.html` — **幾何打磚塊**：多邊形磚塊與精確幾何法線反射物理，支援鍵盤、滑鼠與觸控滑動。
  - `games/game-04.html` ～ `game-06.html` — 預留獨立遊戲槽位。
- **積極思考行動卡（Action Guidance Deck）**
  - 原創星芒羅盤卡背與直排手札紙卡面設計，支援手機觸控與鍵盤 `Enter` / `Space` / `Esc` 操控。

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
│   └── action-card/
│       └── index.html            # 積極思考行動卡 App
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

## 聯絡方式

- **作者**：奇峯 (Wright)
- **GitHub**：[https://github.com/wright0418](https://github.com/wright0418)
- **Email**：[wright0418.wu@gmail.com](mailto:wright0418.wu@gmail.com)
