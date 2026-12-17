// 把 milktea-picker（VanorOS App）打包成独立单文件 HTML：无需 VanorOS，双击/托管即用。
// 原理：把 app/ 下各模块与 Vue 运行时内联；用浏览器版 os shim 替换 ctx.os；图片转 data URL 内联。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const { compile } = require(require.resolve("@vue/compiler-dom", { paths: [HERE, path.join(HERE, "..")] }));
const ROOT = path.resolve(HERE, "..");                 // 仓库根 = 单个 HTML 与 index.html 同目录
const APP_DIR = process.env.APP_DIR || ROOT;           // 应用源码即本仓库根（app.js / app/ / assets/）
const VUE_PATH = path.join(HERE, "vendor", "vue.global.prod.js");
const OUT = path.join(ROOT, "index.html");             // GitHub Pages / 本地双击都用这个入口

const read = (p) => fs.readFileSync(p, "utf8");

// ---------- 1. 读取 Vue 运行时 ----------
const vueSrc = read(VUE_PATH);
if (!/Vue/.test(vueSrc)) throw new Error("vue runtime not found");

// ---------- 2. 内联资源：assets/** 转 data URL ----------
const assetMap = {}; // "assets/products/xxx.jpg" -> data:image/jpeg;base64,...
const OPT_DIR = path.join(ROOT, ".tmp", "optimg");
fs.mkdirSync(OPT_DIR, { recursive: true });
function walk(dir, rel = "") {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const r = rel ? rel + "/" + name : name;
    const st = fs.statSync(full);
    if (st.isDirectory()) { walk(full, r); continue; }
    if (!/\.(jpg|jpeg|png|webp|gif|svg)$/i.test(name)) continue;
    const mime = /\.png$/i.test(name) ? "image/png"
      : /\.svg$/i.test(name) ? "image/svg+xml"
      : /\.webp$/i.test(name) ? "image/webp"
      : /\.gif$/i.test(name) ? "image/gif" : "image/jpeg";
    // 压缩到 220px 长边 / q60（显示尺寸只有 72~88px，够用且体积小 5 倍）
    let bufPath = full;
    if (/\.jpe?g$/i.test(name)) {
      const out = path.join(OPT_DIR, r.replace(/[\/\\]/g, "_"));
      try {
        execFileSync("sips", ["-Z", "220", "-s", "format", "jpeg", "-s", "formatOptions", "60", full, "--out", out], { stdio: "ignore" });
        if (fs.existsSync(out) && fs.statSync(out).size < fs.statSync(full).size) bufPath = out;
      } catch { /* 压缩失败就用原图 */ }
    }
    assetMap["assets/" + r] = "data:" + mime + ";base64," + fs.readFileSync(bufPath).toString("base64");
  }
}
walk(path.join(APP_DIR, "assets"));

// ---------- 3. 读模块源码（去掉 import/export，按依赖顺序拼） ----------
const stripModule = (src) => {
  // 去掉 import 语句
  let s = src.replace(/^import\s+[^;\n]+;?[ \t]*$/gm, "");
  // export const/function -> const/function
  s = s.replace(/^export\s+(const|let|function|class)\s/gm, "$1 ");
  s = s.replace(/^export\s+default\s+/gm, "const __default__ = ");
  return s;
};

const dataSrc = stripModule(read(path.join(APP_DIR, "app/data.js")));
const quizSrc = stripModule(read(path.join(APP_DIR, "app/quiz.js")));
const engineSrc = stripModule(read(path.join(APP_DIR, "app/engine.js")));
const drawSrc = stripModule(read(path.join(APP_DIR, "app/draw.js")));
const i18nSrc = stripModule(read(path.join(APP_DIR, "app/i18n.js")));
const uiSrc = stripModule(read(path.join(APP_DIR, "app/ui.js")));
// 离线预编译模板 → 不需要运行时 eval（CSP 下也能用，体积更小）
const tplMatch = read(path.join(APP_DIR, "app/ui.js")).match(/TEMPLATE = `([\s\S]*?)`;/);
if (!tplMatch) throw new Error("TEMPLATE not found in ui.js");
const compiled = compile(tplMatch[1], { mode: "function", prefixIdentifiers: true });
const renderFnSrc = "const __render = (function(){ const Vue = window.Vue;\n" + compiled.code + "\n})();";
const appSrc = stripModule(read(path.join(APP_DIR, "app.js")));

// app.js 里的 export default 是 { styles, mount, selfTest }，在浏览器入口直接调用
// 但 app.js 里 import 的符号都是全局变量了 —— 去掉 import 后可直接引用。

// ---------- 4. 组装 <script> ----------
const cssFont = `--font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;`;

const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>奶茶选择器</title>
<style id="vanor-base-tokens">
:root {
  ${cssFont}
  --accent: #805D47; --accent-rgb: 128, 93, 71;
  --accent-deep: #6F4F3B;
  --accent-contrast: #fff;
  --accent2: #DEA6A5; --accent2-rgb: 222, 166, 165;
  --accent3: #EFDFB8; --accent3-rgb: 239, 223, 184;
  --mint: #DEA6A5; --mint-rgb: 222, 166, 165;
  --sun: #EFDFB8; --sun-rgb: 239, 223, 184;
  --moon: #DEA6A5; --moon-rgb: 222, 166, 165;
  --good-rgb: 128, 93, 71; --good-fg: #6F4F3B;
  --warn-rgb: 190, 104, 56; --warn-fg: #9e5428;
  --line: #EADCC8; --line-strong: #DCC8AE;
  --bg-soft: #FEF7ED; --bg-raise: #FFFFFF; --bg-hover: #F7EDDD;
  --bg-strong: #F1E4CF; --bg-input: #FFFFFF;
  --fg: #805D47; --fg-dim: #805D47; --fg-faint: #805D47;
  --bg-glass: rgba(255, 255, 255, 0.92);
  --bg-glass-drop: rgba(255, 255, 255, 0.96);
  --shadow: 0 12px 32px rgba(60, 40, 20, 0.18);
  --shadow-sm: 0 2px 8px rgba(60, 40, 20, 0.12);
  --mask: rgba(24, 30, 42, 0.32);
}
html, body { height: 100%; margin: 0; }
body { background: #F7EDDD; overflow: hidden; }
#app-root { height: 100%; display: flex; flex-direction: column; }
#app-root .app { flex: 1 1 0%; min-height: 0; height: auto; }
/* va- 布局工具类（独立页需自带） */
.va-vstack { display: flex; flex-direction: column; min-height: 0; min-width: 0; }
.va-hstack { display: flex; flex-direction: row; min-height: 0; min-width: 0; }
.va-fill { flex: 1 1 0%; min-height: 0; min-width: 0; }
.va-scroll { overflow-y: auto; min-height: 0; scrollbar-gutter: stable; }
.va-bar { flex: none; display: flex; align-items: center; gap: 8px; min-width: 0; }
/* 窄屏自适应规则统一写在 app/ui.js 里（应用窗口/网页两端共用），这里只处理独立页的页面级问题 */
html, body { overflow-x: hidden; }
#app-root .app { min-height: 0; }
</style>
<style id="vanor-app-styles"></style>
</head>
<body>
<div id="app-root"></div>
<script id="vue-runtime">${vueSrc.replace(/<\/script>/g, "<\\/script>")}</script>
<script id="app-bundle">
// ===== 独立网页版：浏览器 os shim + 应用本体 =====
(function () {
"use strict";
// ===== 独立网页版：浏览器 os shim + 应用本体 =====
window.__bootStage = "start";
window.addEventListener("error", (e) => { window.__bootErr = String(e.message || e); });
const ASSETS = ${JSON.stringify(assetMap)};

${dataSrc}
${quizSrc}
${engineSrc}
${drawSrc}
${i18nSrc}
${uiSrc}
${appSrc}

// ---------- 浏览器 os shim ----------
const STORE_PREFIX = "milktea-picker.standalone.";
const ls = {
  async get(key, def) {
    try {
      const raw = window.localStorage.getItem(STORE_PREFIX + key);
      if (raw == null) return def;
      return JSON.parse(raw);
    } catch { return def; }
  },
  async set(key, val) {
    try { window.localStorage.setItem(STORE_PREFIX + key, JSON.stringify(val)); } catch {}
  },
  async del(key) {
    try { window.localStorage.removeItem(STORE_PREFIX + key); } catch {}
  },
};

// 轻量 toast 替代 os.notify
let toastEl = null, toastTimer = 0;
function toast(msg, sub, opts) {
  const text = String(msg || "") + (sub ? " · " + sub : "");
  if (!text) return;
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.style.cssText = "position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:99999;padding:10px 16px;border-radius:12px;background:rgba(40,28,18,.92);color:#fff;font:500 13px/1.4 -apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25);max-width:80vw;text-align:center;opacity:0;transition:opacity .2s;pointer-events:none;";
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = text;
  toastEl.style.opacity = "1";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.style.opacity = "0"; }, 2200);
}

// 远程联名：浏览器里直接用 fetch（同 service.js 的清洗逻辑）
async function fetchCollabs(url, brands) {
  const u = new URL(url, location.href);
  if (!/^https?:$/.test(u.protocol)) throw new Error("only http(s) allowed");
  const r = await fetch(u.href, { headers: { accept: "application/json, text/plain, */*", "cache-control": "no-cache" } });
  if (!r.ok) throw new Error("http " + r.status);
  const text = await r.text();
  let data;
  try { data = JSON.parse(text); } catch { throw new Error("invalid json"); }
  const arr = Array.isArray(data) ? data : data && Array.isArray(data.items) ? data.items : null;
  if (!arr) throw new Error("no items");
  const ids = new Set(String(brands || "").split(",").map(s => s.trim()).filter(Boolean));
  const items = arr.map((x) => {
    if (!x || typeof x !== "object") return null;
    const brand = String(x.brand || "").trim();
    if (!ids.has(brand)) return null;
    const ip = String(x.ip || "").trim().slice(0, 40);
    if (!ip) return null;
    const date = /^\\d{4}-\\d{2}-\\d{2}$/.test(String(x.date || "")) ? String(x.date) : "";
    if (!date) return null;
    return { brand, ip, product: String(x.product || "").trim().slice(0, 60), date, note: String(x.note || "").trim().slice(0, 80) };
  }).filter(Boolean).slice(0, 40);
  if (!items.length) throw new Error("no valid items");
  items.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const version = Number.isFinite(Number(data && data.version)) ? Number(data.version) : items.length;
  return { version, updatedAt: String((data && data.updatedAt) || items[0].date), items };
}

// 浏览器快捷键（代替 os.shortcuts.add）
const shortcutHandlers = [];
document.addEventListener("keydown", (e) => {
  for (const it of shortcutHandlers) {
    if (it.keys(e)) { e.preventDefault(); it.fn(); return; }
  }
});

const osShim = {
  lang: (navigator.language || "zh-CN").startsWith("en") ? "en" : "zh-CN",
  storage: ls,
  appUrl(p) {
    const key = String(p || "");
    if (ASSETS[key]) return ASSETS[key];
    // 兜底：品类图
    return ASSETS["assets/milktea.jpg"] || "";
  },
  setSub() {},
  setStatus() {},
  notify: toast,
  confirm: (msg) => Promise.resolve(window.confirm(String(msg || ""))),
  ask: () => Promise.reject(new Error("网页版不支持 AI 检索（请在 VanorOS 内使用）")),
  shortcuts: {
    add(combo, fn) {
      const parts = String(combo || "").toLowerCase().split("+");
      const needMod = parts.includes("mod");
      const needShift = parts.includes("shift");
      const key = parts[parts.length - 1];
      const handler = { keys: (e) => {
        const mod = e.metaKey || e.ctrlKey;
        if (needMod !== mod) return false;
        if (needShift !== !!e.shiftKey) return false;
        return (e.key || "").toLowerCase() === key;
      }, fn };
      shortcutHandlers.push(handler);
      return () => { const i = shortcutHandlers.indexOf(handler); if (i >= 0) shortcutHandlers.splice(i, 1); };
    },
  },
  async upload(blob, path) {
    const reader = new FileReader();
    const dataUrl = await new Promise((resolve, reject) => {
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(reader.error || new Error("read failed"));
      reader.readAsDataURL(blob);
    });
    return { path: dataUrl };
  },
  async download(_path, name) {
    // path 传入的是 dataUrl（见 upload）
    if (/^data:/.test(String(_path || ""))) {
      const a = document.createElement("a");
      a.href = _path;
      a.download = String(name || "milktea.png");
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  },
  async writeText(_path, text) {
    try { window.localStorage.setItem(STORE_PREFIX + "writeText." + _path, String(text)); } catch {}
    console.log("[standalone] writeText", _path, text);
  },
  service: {
    open(_id, args) {
      // 模拟 Channel 协议：onData / onExit / close
      let dataCb = null, exitCb = null, closed = false;
      const ch = {
        onData(cb) { dataCb = cb; },
        onExit(cb) { exitCb = cb; },
        close() { closed = true; },
      };
      fetchCollabs(args.url, args.brands).then(
        (payload) => {
          if (closed) return;
          dataCb && dataCb(JSON.stringify({ type: "done", result: payload }));
          exitCb && exitCb(0);
        },
        (e) => {
          if (closed) return;
          dataCb && dataCb(JSON.stringify({ type: "error", message: String((e && e.message) || e) }));
          exitCb && exitCb(1);
        }
      );
      return Promise.resolve(ch);
    },
  },
};

// 注入样式 + 把 app.js 里的 os/Vue 变量设好（必须在 createApp 之前）
document.getElementById("vanor-app-styles").textContent = STYLES;
os = osShim;
Vue = window.Vue;

// 挂载到 #app-root
const root = document.getElementById("app-root");
const rootEl = document.createElement("div");
rootEl.style.cssText = "flex:1 1 0%;min-height:0;display:flex;flex-direction:column;";
root.appendChild(rootEl);
${renderFnSrc}
try {
  const app = Vue.createApp({ setup: makeSetup(), render: __render });
  app.mount(rootEl);
} catch (e) {
  rootEl.innerHTML = '<pre style="margin:16px;padding:12px;border-radius:8px;background:#fff;color:#a33;font:12px/1.5 monospace;white-space:pre-wrap;overflow:auto">奶茶选择器加载失败：' + String((e && e.stack) || e) + '</pre>';
  console.error(e);
}
})();
</script>
</body>
</html>
`;

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, html);
const kb = (fs.statSync(OUT).size / 1024).toFixed(0);
console.log("OK →", OUT);
console.log("size:", kb + " KB", "| assets inlined:", Object.keys(assetMap).length);
