# 🧋 奶茶选择器 Milk Tea Picker

选不出喝什么？告诉我「现在几点、吃了什么、天气、身体状态、预算、常去的店」，
30 秒内给出 3 杯推荐；还有盲盒、分享卡、本周杯数、「你是什么奶茶型人格」趣味测试。

## 两种用法

### 1. 网页版（任何人打开即用）

直接打开仓库里的 `index.html`（可双击本地打开，也可托管成网址）。

页面上所有功能都可用：推荐、盲盒、分享卡、人格测试、联名（自动从远程 JSON 拉取）。
唯一不可用的是「AI 联网刷新联名」——它依赖 VanorOS 的 `os.ask`，网页版没有后端模型。

### 2. VanorOS 应用（应用端）

本仓库根目录就是一个 VanorOS App（`SKILL.md` + `app.js` + `app/` + `assets/`），
安装到 VanorOS 后可在桌面打开，功能更全（含 AI 联网刷新联名）。

## 部署成网址（GitHub Pages）

1. 把本仓库推送到 GitHub；
2. 仓库 **Settings → Pages** → Source 选 **Deploy from a branch** →
   Branch 选 `main`、目录选 `/ (root)` → Save；
3. 等 1 分钟，访问 `https://<你的用户名>.github.io/<仓库名>/` 即可。

> 仓库里已包含构建好的 `index.html`，不需要 GitHub Actions 或服务器。

## 自行构建网页版（改了源码之后）

```bash
npm install        # 只有 @vue/compiler-dom 一个开发依赖
npm run build      # 生成根目录 index.html（单文件，图片/代码全内联）
```

## 目录结构

```
index.html            构建产物：独立单文件网页版（可直接打开 / 托管）
SKILL.md              VanorOS 应用清单与说明
app.js                应用入口（VanorOS App 的 mount + 自测）
app/data.js           品牌 / 产品 / 品类图数据
app/engine.js         推荐引擎（打分排序）
app/quiz.js           奶茶人格测试题库与计分
app/draw.js           分享卡 canvas 绘制
app/i18n.js           中英双语文案
app/ui.js             样式与模板
service.js            联名数据远程拉取服务（VanorOS 侧）
assets/               产品图与品类图
scripts/build-web.mjs 把 VanorOS App 打包成单文件网页版的脚本
scripts/vendor/       内联用的 Vue 运行时
```

## 版权与说明

产品图片与品牌名用于产品展示；饮品数据（价格、热量、咖啡因）为示例数据，可能与门店实际有出入。
