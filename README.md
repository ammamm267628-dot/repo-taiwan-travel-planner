# 島嶼慢遊｜台灣特色景點 × 行程規劃器

一個行銷台灣特色景點、並讓使用者規劃台灣境內旅行行程的靜態網站。
純 HTML / CSS / JavaScript，無建置步驟，可直接以 `file://` 開啟，
或部署到 GitHub Pages（相對路徑，支援子路徑）。

## 功能

- 38 個台灣特色景點（北部／中部／南部／東部／離島，含士林／逢甲／花園／基隆廟口四大夜市），
  含真實照片、介紹、建議停留時間、預算估計、最佳時節、交通提示與 Google 地圖連結
- Leaflet + OpenStreetMap 景點地圖：38 個標記，點標記可直接加入行程
- 每張景點卡附 Agoda 訂房、Klook 體驗、KKday 行程搜尋連結
- 台灣美食必吃夜市小吃清單、適合族群與熱門搜尋關鍵字區塊
- SEO：canonical、Open Graph/Twitter Card、JSON-LD（WebSite + 38 個 TouristAttraction）、
  robots.txt、sitemap.xml；LINE/Facebook/X 社群分享按鈕
- 深色模式切換、回到頂部、卡片 hover 效果
- 依地區、主題、關鍵字篩選／搜尋景點
- 行程規劃器：1–7 天、加入／移除景點、上下排序、跨天移動
- 每日與全程時間、預算自動估算
- 七條精選路線一鍵載入（北／中／南台灣、花東、美食夜市、親子輕鬆各 3 天，離島跳島 4 天）
- 每日行程一鍵開啟 Google Maps 多點路線（origin/waypoints/destination）
- 行程自動存入 localStorage；可列印（列印樣式）、匯出 .txt / .json
- 分享連結：行程編碼進 URL hash，開啟連結即還原行程
- 響應式設計、無障礙標籤與焦點狀態、SEO / Open Graph meta

## 圖片

所有照片皆為真實攝影作品，取自 Wikimedia Commons，
依 CC BY / CC BY-SA / CC0 / Public domain 等授權使用，
作者與來源逐張標示於 [CREDITS.md](CREDITS.md) 與網站「圖片來源與授權」區。
線上版以 Commons Special:FilePath?width=1600 連結載入縮放圖。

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
app.js                      前台邏輯（fetch 載入 attractions.json）
attractions.json            景點／範例路線／美食資料（後台可編輯）
admin.html                  管理後台（GitHub API 讀寫 attractions.json）
（照片以 Wikimedia Commons Special:FilePath 連結載入，39 張：hero＋38 景點）
robots.txt / sitemap.xml    SEO 爬蟲與網站地圖
CREDITS.md                  圖片作者／授權／來源清單
credits.json                圖片授權機器可讀清單
.nojekyll                   停用 Jekyll 處理
.github/workflows/pages.yml GitHub Pages 自動部署
```

## 注意

景點預算為每人門票與在地小額消費估算，不含跨縣市交通與住宿；
開放狀況與票價請以官方公告為準。

## 管理後台（admin.html）

網站有後台可以管理景點，不用改程式碼：

- 後台網址：https://ammamm267628-dot.github.io/repo-taiwan-travel-planner/admin.html
  （或從網站頁尾「管理後台」進入）
- 景點、範例路線與美食資料都在 `attractions.json`，前台以 fetch 載入；
  後台透過 GitHub Contents API 讀寫這個檔案（branch `main`），
  儲存即 commit，GitHub Pages 約 1 分鐘後更新網站。

### 建立 Token（第一次使用）

1. 登入 GitHub → 右上頭像 → Settings → Developer settings →
   Personal access tokens → **Fine-grained tokens** → Generate new token。
2. Repository access 選 **Only select repositories**，
   只選 `ammamm267628-dot/repo-taiwan-travel-planner`。
3. Permissions → Repository permissions → **Contents** 選 **Read and write**。
4. 建立後複製 Token（只顯示一次），到後台頁面貼上登入。

### 安全注意事項

- Token 只儲存在你裝置瀏覽器的 localStorage，只傳送到 GitHub API，
  不會寫入 repo；但拿到 Token 的人就能改這個 repo，**絕對不要分享**。
- 共用電腦用完請在後台按「登出」清除 Token。
- Token 外洩時立刻到 GitHub 的 Fine-grained tokens 頁面刪除（revoke）該 Token。
- 後台頁面已設定 noindex，不會被搜尋引擎收錄。
