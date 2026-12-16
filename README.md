# 島嶼慢遊｜台灣特色景點 × 行程規劃器

一個行銷台灣特色景點、並讓使用者規劃台灣境內旅行行程的靜態網站。
純 HTML / CSS / JavaScript，無建置步驟，可直接以 `file://` 開啟，
或部署到 GitHub Pages（相對路徑，支援子路徑）。

## 功能

- 24 個台灣特色景點（北部／中部／南部／東部／離島），含真實照片、
  介紹、建議停留時間、預算估計、最佳時節、交通提示與 Google 地圖連結
- 依地區、主題、關鍵字篩選／搜尋景點
- 行程規劃器：1–7 天、加入／移除景點、上下排序、跨天移動
- 每日與全程時間、預算自動估算
- 四條精選路線一鍵載入（北／中／南台灣、花東各 3 天）
- 行程自動存入 localStorage；可列印（列印樣式）、匯出 .txt / .json
- 分享連結：行程編碼進 URL hash，開啟連結即還原行程
- 響應式設計、無障礙標籤與焦點狀態、SEO / Open Graph meta

## 圖片

所有照片皆為真實攝影作品，取自 Wikimedia Commons，
依 CC BY / CC BY-SA / CC0 / Public domain 等授權使用，
作者與來源逐張標示於 [CREDITS.md](CREDITS.md) 與網站「圖片來源與授權」區。
照片經縮放（最寬 1600px）與 JPEG 壓縮以利網頁載入。

## 本機預覽

```bash
python3 -m http.server 8000
# 開啟 http://localhost:8000
```

或直接用瀏覽器開啟 `index.html`。

## 部署到 GitHub Pages

1. 在 GitHub 建立新 repository（例如 `taiwan-travel-site`）。
2. 把本資料夾內容推上 `main` 分支：

   ```bash
   git init
   git add .
   git commit -m "Taiwan travel site with itinerary planner"
   git branch -M main
   git remote add origin https://github.com/<你的帳號>/taiwan-travel-site.git
   git push -u origin main
   ```

3. 到 repo 的 **Settings → Pages → Build and deployment**，
   Source 選擇 **GitHub Actions**。
4. 之後每次 push 到 `main`，`.github/workflows/pages.yml`
   會自動部署；網址為 `https://<你的帳號>.github.io/taiwan-travel-site/`。

## 檔案結構

```
index.html                  主頁（行銷落地頁＋規劃器）
styles.css                  樣式（含列印樣式）
app.js                      景點資料與規劃器邏輯
images/                     25 張真實照片（hero＋24 景點）
CREDITS.md                  圖片作者／授權／來源清單
credits.json                圖片授權機器可讀清單
.nojekyll                   停用 Jekyll 處理
.github/workflows/pages.yml GitHub Pages 自動部署
```

## 注意

景點預算為每人門票與在地小額消費估算，不含跨縣市交通與住宿；
開放狀況與票價請以官方公告為準。
