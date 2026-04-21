# MindfulPath (正念之路)

這是一個寧靜的正念引導網頁應用程式，包含呼吸練習、感恩日記與每日心情追蹤功能。

## 功能特點

- **正念呼吸練習**：引導式的盒子呼吸法（4-4-4），伴隨視覺動畫。
- **感恩日記**：記錄並保存生命中的感激時刻，存儲於本地瀏覽器。
- **心情追蹤**：每日情緒記錄與趨勢圖表展示。
- **沉浸式設計**：毛玻璃質感與動態漸層背景。

## 技術棧

- React 19
- Vite
- Tailwind CSS 4
- Framer Motion
- Recharts
- Date-fns

## 如何運行

1. 安裝依賴：
   ```bash
   npm install
   ```

2. 啟動開發伺服器：
   ```bash
   npm run dev
   ```

3. 構建生產版本：
   ```bash
   npm run build
   ```

## 部署

本專案已配置 GitHub Actions。當您推送到 `main` 分支時，它會自動部署到 GitHub Pages。
請確保在 GitHub 倉庫設置中：
1. 前往 **Settings > Pages**。
2. 在 **Build and deployment > Source** 中選擇 **GitHub Actions**。
