// 奶茶选择器：单页快选——条件全展一屏，点一下即时换结果；盲盒、分享卡、联名联网检索
// 数据 app/data.js · 引擎 app/engine.js · 出图 app/draw.js · 界面 app/ui.js · 文案 app/i18n.js
import { BRANDS, PRODUCTS, CATS, COLLABS, COLLAB_SNAPSHOT_AT, brandOf, photoPath, catOf, PRODUCT_IMAGES } from "./app/data.js";
import { recommend, blindPick, scoreProduct, summarize, budgetRange, suggestTemp, deriveMemory } from "./app/engine.js";

import { drawShareCard } from "./app/draw.js";
import { L, makeTr } from "./app/i18n.js";
import { STYLES, TEMPLATE } from "./app/ui.js";
import { QUIZ, PERSONAS, PERSONA_ORDER, scoreQuiz, validPersona } from "./app/quiz.js";

let os, Vue;

const M_KEY = "milktea.memory";
const W_KEY = "milktea.week";
const C_KEY = "milktea.collabs.v3";
const A_KEY = "milktea.adopted";
const MEM_KEY = "milktea.pref.memory";
const V_KEY = "milktea.collabs.remote";
const CACHE_MS = 24 * 3600 * 1000;
// 远程联名数据地址（默认值）。留空则只用本地快照 + 用户手动更新。
// 填 GitHub Gist 的 raw 地址即可，例如：
//   https://gist.githubusercontent.com/<用户>/<gist-id>/raw/collabs.json
// 运行时可在「我的偏好记忆」的存储里覆盖：键 milktea.collabs.url
const REMOTE_URL = "https://gist.githubusercontent.com/sia737/31eea701cb314bff8980ec75cc947765/raw/collabs.json";
const URL_KEY = "milktea.collabs.url";
const LAST_KEY = "milktea.collabs.lastCheck";
// 自动检查间隔：默认 6 小时。0 = 关闭自动更新（只保留启动时拉一次）
const AUTO_INTERVAL_MS = 6 * 3600 * 1000;
// 界面开着时的轮询粒度：每 30 分钟看一眼是否到点了（不真的每次都请求）
const TICK_MS = 30 * 60 * 1000;
// 拉取失败后的退避：30 分钟后再试，而不是等满 6 小时
const FAIL_BACKOFF_MS = 30 * 60 * 1000;
const IV_KEY = "milktea.collabs.intervalH";
const Q_KEY = "milktea.quiz.persona";   // 记住的人格 id（用户选择"记住"时才写）

const DEFAULT_PROFILE = {
  time: "afternoon",
  food: "none",
  weather: "mild",
  body: "fine",
  budgetId: "b3",
  budgetMin: 0,
  budgetMax: 999,
  brands: [],
  wantsCollab: false,
  // 进阶偏好
  tastes: [],
  purpose: "",
  novelty: "",
  persona: "",   // 奶茶人格 id（仅用户选择「记住」时持久化）
};

function autoTime(now) {
  const h = (now || new Date()).getHours();
  if (h < 11) return "morning";
  if (h < 16) return "afternoon";
  if (h < 21) return "evening";
  return "night";
}

// 本周起点：周一 00:00（周日属于上一周，所以周日晚上自然就切到新的一周计数）
function weekStart(d) {
  const t = new Date(d || Date.now());
  t.setHours(0, 0, 0, 0);
  const day = (t.getDay() + 6) % 7; // 周一=0 … 周日=6
  t.setDate(t.getDate() - day);
  return t;
}

// 用本周周一的本地日期作为 key，跨年、跨月都不会错
function weekKey(d) {
  const t = weekStart(d);
  return t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0");
}

function clamp(n, a, b) {
  return Math.max(a, Math.min(b, n));
}

function fmtAt(ts) {
  const d = new Date(Number(ts) || Date.now());
  return (d.getMonth() + 1) + "/" + d.getDate() + " " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}

function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// 把模型返回的 JSON 规范成联名条目（品牌 id 校验、日期校验）
export function normalizeCollabJson(text) {
  const raw = String(text || "");
  const a = raw.indexOf("[");
  const b = raw.lastIndexOf("]");
  if (a < 0 || b <= a) return [];
  let arr;
  try { arr = JSON.parse(raw.slice(a, b + 1)); } catch { return []; }
  if (!Array.isArray(arr)) return [];
  const ids = BRANDS.map((x) => x.id);
  const out = [];
  for (const it of arr) {
    if (!it || typeof it !== "object") continue;
    const brand = ids.indexOf(String(it.brand || "").trim()) >= 0 ? String(it.brand).trim() : "";
    const ip = String(it.ip || "").trim().slice(0, 18);
    if (!brand || ip.length < 2) continue;
    out.push({
      id: "live-" + brand + "-" + out.length,
      brand,
      ip,
      product: String(it.product || "联名款").trim().slice(0, 20),
      date: /^\d{4}-\d{2}-\d{2}$/.test(String(it.date || "")) ? String(it.date) : "",
      note: String(it.note || "联名活动").trim().slice(0, 40),
      live: true,
    });
    if (out.length >= 8) break;
  }
  out.sort((x, y) => (y.date || "").localeCompare(x.date || ""));
  return out;
}

function createDispose() {
  const fns = [];
  return {
    add(fn) { if (typeof fn === "function") fns.push(fn); },
    run() { while (fns.length) fns.pop()(); },
  };
}

function makeSetup() {
  const { ref, reactive, computed, onMounted, onBeforeUnmount } = Vue;
  return function setup() {
    const tt = computed(() => L[os?.lang] || L.en);
    const tr = (k, v) => makeTr(os)(k, v);

    const state = reactive({
      confirmed: false,
      collabBusy: false,
      collabAt: Date.parse(COLLAB_SNAPSHOT_AT + "T00:00:00") || 0,
      collabErr: "",
      collabLive: false,
      collabRemote: false,
      collabVersion: 0,
      source: { open: false, url: "", hours: 6, status: "", statusKind: "", testing: false, current: "" },
      pickedId: "",
      query: "",
      autoSlot: "afternoon",
      searchFocus: false,
      weekKeyCache: "",
      advOpen: false,
      memoryCleared: false,
      picksVersion: 0,
      moreOpen: false,
      burst: false,
      adopted: [],
      adoptedOpen: false,
      weekCount: 0,
      memBrands: [],
      lastBrand: "",
      personaRemembered: "",
    });
    const profile = reactive({ ...DEFAULT_PROFILE, brands: [] });
    const picks = reactive([]);
    const collabs = reactive(COLLABS.slice());
    const dice = reactive({ open: false, phase: "idle", progress: 0, pick: null, reel: [], lidOpen: false, shakeDur: 420 });
    const quiz = reactive({ open: false, step: "intro", idx: 0, answers: [], remembered: false });
    const share = reactive({ open: false, saving: false });

    const appEl = ref(null);
    const bodyEl = ref(null);
    const canvasEl = ref(null);
    const dispose = createDispose();
    const timers = [];
    const later = (fn, ms) => { const id = setTimeout(fn, ms); timers.push(id); return id; };

    // —— 派生 ——
    const brands = computed(() => BRANDS);
    const autoSlot = computed(() => state.autoSlot);
    // 时段主题：跟随用户选的时段（不是固定当前时间），拖动时段就能看到配色变化
    const moodClass = computed(() => profile.time || "afternoon");
    // 白天出太阳、夜里出月亮星星
    const isDay = computed(() => profile.time === "morning" || profile.time === "afternoon");
    const weekCount = computed(() => state.weekCount);
    const best = computed(() => picks[0] || null);
    const alts = computed(() => picks.slice(1));
    const hasAlts = computed(() => alts.value.length > 0);
    const topReasons = computed(() => ((best.value && best.value.reasons) || []).slice(0, 3));
    function reasonOf(s) {
      // 不在卡片里重复「常去店」这类泛理由，只留和这杯强相关的
      const rs = (s && s.reasons) || [];
      const r = rs.find((x) => x.i !== "🏬" && x.i !== "🔥");
      return r ? r.t : "";
    }
    const hasWarns = computed(() => !!(best.value && best.value.warnings && best.value.warnings.length));
    const hasCollabs = computed(() => collabs.length > 0);
    const pickedItem = computed(() => picks.find((s) => s.p.id === state.pickedId) || best.value || null);
    // 选中的不是第一张时才提示，避免与首卡重复
    const showPickedBar = computed(() => !!(pickedItem.value && best.value && pickedItem.value.p.id !== best.value.p.id));
    const ctaLabel = computed(() => {
      const it = pickedItem.value;
      if (!it) return tt.value.chooseThis;
      return tr("chooseWith", { name: it.p.name, price: it.p.price });
    });
    const noBrandPicked = computed(() => profile.brands.length === 0);
    function brandOn(id) { return profile.brands.indexOf(id) >= 0; }
    const weekLabel = computed(() => tr("weekCups", { n: state.weekCount }));

    function catName(p) { return catOf(p).name; }

    // 联名卡缩略图：先按联名产品名匹配，再退回该品牌任意在售款的图
    function collabThumb(c) {
      const byName = PRODUCTS.find((p) => p.brand === c.brand && p.name.indexOf(String(c.product || "").slice(0, 4)) >= 0);
      const hit = byName || PRODUCTS.find((p) => p.brand === c.brand);
      return hit ? photoUrl(hit) : "assets/milktea.jpg";
    }

    // 背景珍珠：14 颗，尺寸/起点/漂移/周期各不相同，固定一次避免重渲染时跳动
    const bubbleSeeds = [];
    (function makeBubbles() {
      let seed = 20261202;
      const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
      for (let i = 0; i < 14; i++) {
        const size = 4 + rnd() * 12;
        bubbleSeeds.push({
          left: rnd() * 96 + 2,
          size: Math.round(size),
          dur: 16 + rnd() * 18,
          delay: -rnd() * 30,
          dx: Math.round((rnd() - 0.5) * 90),
          op: 0.35 + rnd() * 0.4,
        });
      }
    })();

    // 表盘：四个时段落在 12/3/6/9 点方向，指针指向当前所选
    const DIAL_ORDER = ["morning", "afternoon", "evening", "night"];
    const DIAL_ANGLE = { morning: 0, afternoon: 90, evening: 180, night: 270 };

    const dialAngle = computed(() => DIAL_ANGLE[profile.time] != null ? DIAL_ANGLE[profile.time] : 90);

    function dialSlotStyle(idx) {
      // 12 点 → 3 点 → 6 点 → 9 点，半径 40%（相对容器）
      const deg = -90 + idx * 90;
      const rad = (deg * Math.PI) / 180;
      const r = 40;
      return {
        left: (50 + Math.cos(rad) * r) + "%",
        top: (50 + Math.sin(rad) * r) + "%",
      };
    }

    // 12 道刻度线：每 30° 一道，靠近圆周
    function dialTick(n) {
      const deg = -90 + (n - 1) * 30;
      const rad = (deg * Math.PI) / 180;
      const r1 = 41.5, r2 = 45.5;
      return {
        x1: (50 + Math.cos(rad) * r1).toFixed(2),
        y1: (50 + Math.sin(rad) * r1).toFixed(2),
        x2: (50 + Math.cos(rad) * r2).toFixed(2),
        y2: (50 + Math.sin(rad) * r2).toFixed(2),
        "stroke-width": n % 3 === 1 ? "1.9" : "1.2",
      };
    }

    // 收起时用一句话概括当前"更多条件"的选择
    const moreSummary = computed(() => {
      const t = tt.value;
      const f = (t.optFood || []).find((x) => x.v === profile.food);
      const w = (t.optWeather || []).find((x) => x.v === profile.weather);
      const b = (t.optBody || []).find((x) => x.v === profile.body);
      const parts = [];
      if (f) parts.push(f.label);
      if (w) parts.push(w.label);
      if (b) parts.push(b.label);
      return parts.join(" · ");
    });

    const autoSlotLabel = computed(() => {
      const o = (tt.value.optTime || []).find((x) => x.v === state.autoSlot);
      return o ? o.label : "";
    });

    function bubbleStyle(n) {
      const b = bubbleSeeds[(n - 1) % bubbleSeeds.length];
      return {
        left: b.left + "%",
        width: b.size + "px",
        height: b.size + "px",
        animationDuration: b.dur.toFixed(1) + "s",
        animationDelay: b.delay.toFixed(1) + "s",
        opacity: b.op.toFixed(2),
        "--dx": b.dx + "px",
      };
    }

    function haystack(p) {
      return [p.name, brandOf(p.brand).name, brandOf(p.brand).short, p.feature, p.desc,
        (p.ing || []).join(" "), (p.tags || []).join(" "), catOf(p).name].join(" ").toLowerCase();
    }

    const searchHits = computed(() => {
      const q = state.query.trim().toLowerCase();
      if (!q) return [];
      return PRODUCTS.filter((p) => haystack(p).indexOf(q) >= 0)
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 12);
    });

    function pickSearch(p) {
      setPicks([{ p, ...scoreProduct(p, profile, collabs, os.lang) }]);
      state.pickedId = p.id;
      state.query = "";
      state.searchFocus = false;
      bodyEl.value?.scrollTo({ top: 0, behavior: "smooth" });
    }
    // 失焦延迟关闭，让 mousedown 先执行
    function onSearchBlur() { later(() => { state.searchFocus = false; }, 160); }
    function calClass(cal) {
      const n = Number(cal) || 0;
      if (n <= 200) return "light";
      if (n >= 350) return "heavy";
      return "";
    }

    // 品牌排行：按该品牌在售产品的销量合计
    const rankedBrands = computed(() => {
      const rows = BRANDS.map((b) => {
        const items = PRODUCTS.filter((p) => p.brand === b.id);
        const sales = items.reduce((sum, p) => sum + (Number(p.sales) || 0), 0);
        return { ...b, sales, items };
      });
      rows.sort((a, b) => b.sales - a.sales);
      return rows.map((r, i) => ({ ...r, rank: i + 1 }));
    });

    // 品牌价格区间：按该品牌在售款的最低价–最高价
    function priceRange(b) {
      const ps = (b.items || []).map((p) => p.price);
      if (!ps.length) return "";
      const lo = Math.min(...ps);
      const hi = Math.max(...ps);
      return lo === hi ? "¥" + lo : "¥" + lo + "–" + hi;
    }

    // 招牌款：该品牌里销量最高的一款
    function topItem(b) {
      const items = (b.items || []).slice().sort((x, y) => (y.sales || 0) - (x.sales || 0));
      return items[0] || { name: "—" };
    }
    const summaryText = computed(() => summarize(profile));
    const greetTitle = computed(() => {
      const k = { morning: "greetMorning", afternoon: "greetAfternoon", evening: "greetEvening", night: "greetNight" }[profile.time];
      return tr(k);
    });
    const greetSub = computed(() => {
      const k = { morning: "greetSubMorning", afternoon: "greetSubAfternoon", evening: "greetSubEvening", night: "greetSubNight" }[profile.time];
      return tr(k);
    });
    const collabSub = computed(() => {
      if (state.collabBusy) return tt.value.collabSubLoading;
      // 远程数据优先展示它的更新时间，让用户知道新不新
      if (state.collabRemote && state.collabAt) return tr("collabSubRemote", { at: fmtAt(state.collabAt) });
      if (state.collabLive) return tr("collabSubLive", { at: fmtAt(state.collabAt) });
      if (collabs.length) return tr("collabSubSnap", { at: COLLAB_SNAPSHOT_AT });
      return tt.value.collabSubLocal;
    });
    const collabEmpty = computed(() => (state.collabErr ? state.collabErr + " " : "") + tt.value.collabEmpty);
    // 每杯提示：优先用产品自带的针对性建议，再叠加当次情境提醒
    const healthNote = computed(() => {
      const b = pickedItem.value || best.value;
      if (!b) return tt.value.healthOk;
      const notes = [];
      if (b.p.tip) notes.push(b.p.tip);
      if (b.p.cal >= 400) notes.push(tr("calWarn", { cal: b.p.cal }));
      if (b.p.caf >= 100 && (profile.time === "evening" || profile.time === "night")) notes.push(tr("cafWarn", { mg: b.p.caf }));
      if (profile.body === "throat" || profile.body === "cold") notes.push(tt.value.healthSick);
      if (state.weekCount >= 5) notes.push(tr("weekWarn", { n: state.weekCount }));
      if (!notes.length) notes.push(tt.value.healthOk);
      return notes.join(" ");
    });

    function brandName(id) { return brandOf(id).name; }
    function photoUrl(p) { return os.appUrl(photoPath(p)); }

    // 已选记录的图片：老记录没有 photo 字段，用 id/img 反查产品库；都查不到再回退品类图
    // 图片加载失败时退化为占位茶杯图标，而不是破图
    function onImgError(e) {
      const t = e && e.target;
      if (t && t.parentElement) t.parentElement.classList.add("failed");
    }

    function adoptPhoto(a) {
      if (a && a.photo) return os.appUrl(a.photo);
      const baseId = String((a && a.id) || "").replace(/-\d+$/, "");
      const p = PRODUCTS.find((x) => x.id === baseId);
      if (p) return os.appUrl(photoPath(p));
      const owned = new Set(PRODUCT_IMAGES);
      if (a && a.img && owned.has(a.img)) return os.appUrl("assets/products/" + a.img + ".jpg");
      const cat = CATS[a && a.cat] || CATS.milktea;
      return os.appUrl("assets/" + cat.img + ".jpg");
    }

    // —— 即时重算 ——
    function norm(s) {
      return {
        p: s.p,
        score: Number(s.score) || 0,
        reasons: Array.isArray(s.reasons) ? s.reasons : [],
        warnings: Array.isArray(s.warnings) ? s.warnings : [],
        sugar: s.sugar || "五分糖",
        temp: s.temp || "少冰",
        collab: s.collab || null,
      };
    }

    function setPicks(list) {
      picks.splice(0, picks.length, ...(list || []).map(norm));
      state.confirmed = false;
      state.pickedId = picks[0] ? picks[0].p.id : "";
      state.picksVersion++; // 让卡片重新播放入场动画
    }

    function openAdopted() { state.adoptedOpen = true; }
    function closeAdopted() { state.adoptedOpen = false; }
    function removeAdopted(id) {
      const i = state.adopted.findIndex((x) => x.id === id);
      if (i >= 0) state.adopted.splice(i, 1);
      syncWeekCount();
      os.storage.set(A_KEY, state.adopted).catch(() => {});
    }

    async function clearAdopted() {
      if (!state.adopted.length) return;
      const ok = await os.confirm(tt.value.clearConfirm);
      if (!ok) return;
      state.adopted.splice(0, state.adopted.length);
      syncWeekCount();
      state.confirmed = false;
      try { await os.storage.set(A_KEY, state.adopted); } catch { /* ignore */ }
      os.notify(tt.value.cleared, "", { type: "success" });
    }

    // 跨周自动归零：每分钟检查一次本周起点是否变了
    function tickWeek() {
      const key = weekKey();
      if (key !== state.weekKeyCache) {
        state.weekKeyCache = key;
        syncWeekCount();
      }
    }
    function reorderAdopted(item) {
      const p = PRODUCTS.find((x) => x.id === (item && item.id ? String(item.id).replace(/-\d+$/, "") : ""));
      if (p) {
        setPicks([{ p, ...scoreProduct(p, profile, collabs, os.lang) }]);
        state.pickedId = p.id;
      }
      state.adoptedOpen = false;
    }

    function selectCard(id) {
      state.pickedId = id;
      state.confirmed = false;
    }

    function refreshResults() {
      const prof = { ...profile, memory: memory.value };
      const r = recommend(prof, PRODUCTS, collabs, { limit: 3, lang: os.lang });
      setPicks(r.picks);
    }

    function pick(field, v) {
      profile[field] = v;
      if (field === "budgetId") {
        const r = budgetRange(v);
        profile.budgetMin = r.budgetMin;
        profile.budgetMax = r.budgetMax;
      }
      refreshResults();
    }

    function toggleTaste(v) {
      const i = profile.tastes.indexOf(v);
      if (i >= 0) profile.tastes.splice(i, 1);
      else profile.tastes.push(v);
      refreshResults();
    }

    function pickPurpose(v) {
      profile.purpose = profile.purpose === v ? "" : v;
      refreshResults();
    }

    function catLabel(id) {
      const c = CATS[id];
      return c ? c.name : id;
    }
    function tasteLabel(id) {
      const m = { sweet: "偏甜", sour: "偏酸", bitter: "偏苦", fresh: "清爽", rich: "浓郁" };
      return m[id] || id;
    }

    function toggleBrand(id) {
      const i = profile.brands.indexOf(id);
      if (i >= 0) profile.brands.splice(i, 1);
      else profile.brands.push(id);
      refreshResults();
    }

    function focusBrand(id) {
      profile.brands.splice(0, profile.brands.length, id);
      refreshResults();
    }

    function clearBrands() {
      profile.brands.splice(0, profile.brands.length);
      refreshResults();
    }

    function promoteAlt(i) {
      const list = picks.slice();
      const item = list.splice(i + 1, 1)[0];
      if (!item) return;
      list.unshift(item);
      setPicks(list);
    }

    function shuffle() {
      const cur = picks.map((s) => s.p.id);
      let pool = PRODUCTS.filter((p) => cur.indexOf(p.id) < 0);
      if (pool.length < 8) pool = PRODUCTS;
      const r = recommend(profile, pool, collabs, { limit: 3, lang: os.lang });
      setPicks(r.picks);
    }

    function pickCollab(c) {
      const hit = PRODUCTS.find((p) => p.brand === c.brand && p.name === c.product) ||
        PRODUCTS.find((p) => p.brand === c.brand);
      if (!hit) return;
      setPicks([{ p: hit, ...scoreProduct(hit, profile, collabs, os.lang) }]);
      bodyEl.value?.scrollTo({ top: 0, behavior: "smooth" });
    }

    // —— 奶茶人格测试 ——
    const quizTotal = QUIZ.length;
    const quizQ = computed(() => QUIZ[quiz.idx] || QUIZ[0]);
    const quizPct = computed(() => Math.round(((quiz.idx) / quizTotal) * 100));
    const quizResultId = computed(() => scoreQuiz(quiz.answers.map((i, n) => QUIZ[n].opts[i])).persona);
    const quizResult = computed(() => PERSONAS[quizResultId.value] || PERSONAS.tea);
    const quizResultKeyList = computed(() => String(quizResult.value.keys || "").split("·").map((x) => x.trim()).filter(Boolean));
    const quizResultPicks = computed(() => {
      const p = quizResult.value;
      const names = [];
      for (const c of p.cats || []) {
        const hit = PRODUCTS.filter((x) => x.cat === c).sort((a, b) => (b.sales || 0) - (a.sales || 0))[0];
        if (hit) names.push(hit.name);
        if (names.length >= 2) break;
      }
      return names.length ? names : (p.picksFallback || []);
    });
    const quizRemembered = computed(() => quiz.remembered);
    const quizLast = computed(() => {
      const id = state.personaRemembered;
      return id && PERSONAS[id] ? PERSONAS[id] : null;
    });

    function openQuiz() {
      quiz.open = true;
      quiz.step = "intro";
      quiz.idx = 0;
      quiz.answers = [];
      quiz.remembered = !!state.personaRemembered;
    }
    function closeQuiz() {
      quiz.open = false;
    }
    function startQuiz() {
      quiz.step = "ask";
      quiz.idx = 0;
      quiz.answers = [];
    }
    function answerQuiz(i) {
      quiz.answers.splice(quiz.idx, 1, i);
      if (quiz.idx + 1 < quizTotal) {
        quiz.idx += 1;
      } else {
        quiz.step = "result";
        quiz.remembered = false;
      }
    }
    function quizBack() {
      if (quiz.idx > 0) quiz.idx -= 1;
    }
    function applyPersona(remember) {
      const id = quizResultId.value;
      profile.persona = id;
      quiz.remembered = true;
      if (remember) {
        state.personaRemembered = id;
        os.storage.set(Q_KEY, id).catch(() => {});
        os.notify(tt.value.quizRemembered.replace("{name}", quizResult.value.name), "", { type: "success" });
      } else {
        os.notify(tt.value.quizUseOnceDone.replace("{name}", quizResult.value.name), "", { type: "success" });
      }
      refreshResults();
      if (remember) {
        quiz.open = false;
        quiz.remembered = true;
      }
    }
    function quizUseNow() { applyPersona(false); }
    function quizRemember() { applyPersona(true); }
    function quizForget() {
      state.personaRemembered = "";
      profile.persona = "";
      os.storage.set(Q_KEY, "").catch(() => {});
      quiz.remembered = false;
      os.notify(tt.value.quizForgot, "", { type: "success" });
      refreshResults();
    }

    // —— 盲盒 ——
    function openDice() {
      dice.open = true;
      if (dice.phase !== "reveal") startRoll();
    }
    function closeDice() { dice.open = false; }

    // 盲盒：摇盒（盒子晃动 + 进度）→ 开盖 → 揭晓
    function startRoll() {
      if (dice.phase === "rolling") return;
      dice.phase = "rolling";
      dice.progress = 0;
      dice.pick = null;
      dice.lidOpen = false;

      const TOTAL = 1800;   // 摇动总时长
      const SLICES = 18;
      let i = 0;
      const tick = () => {
        i++;
        dice.progress = Math.min(97, Math.round((i / SLICES) * 97));
        // 摇得越久越用力（晃动周期逐渐变短，视觉上更急促）
        dice.shakeDur = Math.max(260, Math.round(460 - (i / SLICES) * 180));
        if (i < SLICES) {
          later(tick, TOTAL / SLICES);
        } else {
          dice.progress = 100;
          // 开盖 → 停顿 → 揭晓
          dice.lidOpen = true;
          later(() => {
            const p = blindPick(profile, PRODUCTS);
            dice.pick = p || null;
            dice.phase = "reveal";
          }, 520);
        }
      };
      tick();
    }

    function rollDice() { startRoll(); }

    function acceptDice() {
      if (!dice.pick) return;
      setPicks([{ p: dice.pick, ...scoreProduct(dice.pick, profile, collabs, os.lang) }]);
      dice.open = false;
      bodyEl.value?.scrollTo({ top: 0, behavior: "smooth" });
    }

    // —— 记录与记忆 ——
    async function loadMemory() {
      try {
        const m = await os.storage.get(M_KEY, null);
        if (m && Array.isArray(m.brands)) {
          state.memBrands = m.brands.filter((id) => BRANDS.some((b) => b.id === id)).slice(0, 6);
          state.lastBrand = String(m.lastBrand || "");
          if (!profile.brands.length && state.memBrands.length) {
            profile.brands.push(...state.memBrands);
          }
        }
      } catch { /* 首次运行 */ }
      try {
        const m = await os.storage.get(MEM_KEY, null);
        if (m && m.cleared) state.memoryCleared = true;
      } catch { /* ignore */ }
      try {
        const a = await os.storage.get(A_KEY, []);
        if (Array.isArray(a)) state.adopted = a.slice(0, 40);
      } catch { /* ignore */ }
      try {
        const pid = await os.storage.get(Q_KEY, "");
        if (pid && validPersona(pid)) {
          state.personaRemembered = pid;
          profile.persona = pid;
        }
      } catch { /* ignore */ }
      syncWeekCount();
    }

    // 本周杯数 = 已选记录里落在本周（周一起算）的条数，保证两个数字永远一致
    // 偏好记忆：从已选记录自动推导；用户可在偏好界面清空
    const memory = computed(() => {
      if (state.memoryCleared || !state.adopted.length) return null;
      return deriveMemory(state.adopted, PRODUCTS);
    });

    function clearMemory() {
      state.memoryCleared = true;
      os.storage.set(MEM_KEY, { cleared: true }).catch(() => {});
      os.notify(tt.value.memCleared, "", { type: "success" });
      refreshResults();
    }

    function syncWeekCount() {
      const start = weekStart().getTime();
      state.weekCount = state.adopted.filter((a) => Number(a.at) >= start).length;
    }

    async function confirmPick() {
      const chosen = picks.find((s) => s.p.id === state.pickedId) || best.value;
      if (!chosen || state.confirmed) return;
      state.confirmed = true;
      state.adopted.unshift({
        id: chosen.p.id + "-" + Date.now(),
        name: chosen.p.name,
        brand: brandOf(chosen.p.brand).name,
        brandId: chosen.p.brand,
        price: chosen.p.price,
        temp: chosen.temp,
        sugar: chosen.sugar,
        cal: chosen.p.cal,
        caf: chosen.p.caf,
        img: chosen.p.img,
        photo: photoPath(chosen.p),   // 完整相对路径，品类图/专属图都对
        cat: chosen.p.cat,
        at: Date.now(),
      });
      if (state.adopted.length > 40) state.adopted.length = 40;
      state.memoryCleared = false;
      os.storage.set(MEM_KEY, { cleared: false }).catch(() => {});
      syncWeekCount();
      try { await os.storage.set(A_KEY, state.adopted); } catch { /* ignore */ }
      state.lastBrand = chosen.p.brand;
      const b = chosen.p.brand;
      if (state.memBrands.indexOf(b) < 0) state.memBrands = [b, ...state.memBrands].slice(0, 6);
      try {
        await os.storage.set(W_KEY, { key: weekKey(), count: state.weekCount });
        await os.storage.set(M_KEY, { brands: state.memBrands, lastBrand: state.lastBrand });
      } catch { /* 存不下也照常用 */ }
      os.notify(tt.value.recorded, chosen.p.name + " · ¥" + chosen.p.price, { type: "success" });
      state.burst = true;
      later(() => { state.burst = false; }, 950);
    }

    // —— 联名：打开先出缓存，后台再联网查最新（不阻塞推荐结果）——
    async function loadCollabCache() {
      // 先看有没有之前拉到的远程数据：有就用它（离线可用）
      try {
        const r = await os.storage.get(V_KEY, null);
        if (r && Array.isArray(r.list) && r.list.length) {
          collabs.splice(0, collabs.length, ...r.list);
          state.collabAt = Number(r.at) || 0;
          state.collabVersion = Number(r.version) || 0;
          state.collabRemote = true;
          return true;
        }
      } catch { /* ignore */ }
      try {
        const c = await os.storage.get(C_KEY, null);
        if (c && Array.isArray(c.list) && c.list.length) {
          collabs.splice(0, collabs.length, ...c.list);
          state.collabAt = Number(c.at) || 0;
          return Date.now() - state.collabAt < CACHE_MS;
        }
      } catch { /* ignore */ }
      return false;
    }

    // —— 远程联名数据：主路径。经 service.js 拉取（应用内 fetch 受同源限制） ——
    // 设计要点：
    //   1) 启动时静默尝试，失败完全不打扰用户（沿用本地快照）
    //   2) 只在远程 version 更大时覆盖，避免来回抖动
    //   3) 与本地缓存分键存储，互不污染
    async function resolveRemoteUrl() {
      // 运行时配置优先，便于不发版就换数据源
      try {
        const custom = await os.storage.get(URL_KEY, "");
        if (custom && /^https?:\/\//.test(custom)) return String(custom);
      } catch { /* ignore */ }
      return REMOTE_URL;
    }

    // 自动更新：只有距上次成功检查超过间隔才真正拉取
    // 运行时读取用户设定的间隔（小时）；0 = 关闭自动更新
    async function resolveInterval() {
      try {
        const h = Number(await os.storage.get(IV_KEY, AUTO_INTERVAL_MS / 3600000));
        if (Number.isFinite(h) && h >= 0) return h * 3600 * 1000;
      } catch { /* ignore */ }
      return AUTO_INTERVAL_MS;
    }

    async function autoUpdate(force) {
      const url = await resolveRemoteUrl();
      const interval = await resolveInterval();
      if (!url || !interval) return false;
      if (state.collabBusy) return false;
      let last = 0;
      try {
        last = Number(await os.storage.get(LAST_KEY, 0)) || 0;
      } catch { /* ignore */ }
      if (!force && Date.now() - last < interval) return false;
      const ok = await pullRemoteCollabs({ manual: false, auto: true });
      // 成功才记满间隔；失败只退避 30 分钟，避免一次网络抖动就整段不重试
      const stamp = ok ? Date.now() : Date.now() - interval + FAIL_BACKOFF_MS;
      try { await os.storage.set(LAST_KEY, stamp); } catch { /* ignore */ }
      return ok;
    }

    async function pullRemoteCollabs(opts) {
      const silent = !(opts && opts.manual);
      const remoteUrl = await resolveRemoteUrl();
      if (!remoteUrl || state.collabBusy) return false;
      state.collabBusy = true;
      if (!silent) {
        state.collabErr = "";
        os.setStatus({ state: "thinking", title: tt.value.refreshing });
      }
      let ch = null;
      try {
        ch = await os.service.open("milktea-picker", {
          url: remoteUrl,
          brands: BRANDS.map((b) => b.id).join(","),
        });
        const payload = await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error("timeout")), 20000);
          let settled = false;
          const done = (fn, v) => {
            if (settled) return;
            settled = true;
            clearTimeout(timer);
            fn(v);
          };
          ch.onData((buf) => {
            let msg;
            try {
              const text = typeof buf === "string" ? buf : new TextDecoder().decode(buf);
              msg = JSON.parse(text);
            } catch {
              return;
            }
            if (msg.type === "done") done(resolve, msg.result);
            else if (msg.type === "error") done(reject, new Error(msg.message || "fetch failed"));
          });
          ch.onExit(() => done(reject, new Error("service exited")));
        });

        // 版本比对：远程不比本地新就不覆盖
        const saved = await os.storage.get(V_KEY, null);
        const prevVersion = Number(saved && saved.version) || 0;
        if (payload.version <= prevVersion) {
          state.collabRemote = true;
          state.collabVersion = prevVersion;
          return false;
        }

        const list = (payload.items || []).map((x, i) => ({
          id: "r" + payload.version + "-" + i,
          brand: x.brand,
          ip: x.ip,
          product: x.product || "",
          date: x.date,
          note: x.note || "",
        }));
        if (!list.length) return false;

        collabs.splice(0, collabs.length, ...list);
        state.collabAt = Date.now();
        state.collabLive = false;
        state.collabRemote = true;
        state.collabVersion = payload.version;
        await os.storage.set(V_KEY, { version: payload.version, at: state.collabAt, list });
        refreshResults();
        if (!silent) os.notify(tr("collabOk", { n: list.length }), "", { type: "success" });
        return true;
      } catch (e) {
        if (!silent) state.collabErr = tt.value.collabFail;
        return false;
      } finally {
        if (ch) { try { ch.close(); } catch { /* ignore */ } }
        state.collabBusy = false;
        if (!silent) os.setStatus(null);
      }
    }

    // 联名更新：用户点「更新」才发起，一次 Agent 检索 + 结构化，结果写缓存供所有人复用。
    // 成本控制：一次只问一个提示词、限制只搜 2 次、最多 8 条；缓存 24 小时避免重复请求。
    async function refreshCollabs(force) {
      if (state.collabBusy) return;
      // 配了远程地址时优先走远程（更快、更准、不花 token）
      if (await resolveRemoteUrl()) {
        const ok = await pullRemoteCollabs({ manual: true });
        if (ok) return;
        // 远程失败：若已有可用数据就不再降级打扰，只有用户强制刷新才继续走 AI
        if (!force && collabs.length) return;
      }
      if (!force) {
        const fresh = await loadCollabCache();
        if (fresh) return;
      }
      state.collabBusy = true;
      state.collabErr = "";
      os.setStatus({ state: "thinking", title: tt.value.refreshing });
      const today = new Date().toISOString().slice(0, 10);
      const brandLine = BRANDS.map((b) => b.id + "=" + b.name).join("，");
      const prompt = [
        "今天是 " + today + "。用一次联网搜索，找出最近 30 天内中国连锁茶饮品牌正在进行的联名活动。最多搜 2 次就停。",
        "只输出 JSON 数组，不要解释、不要代码围栏。每项：",
        '{"brand":"上面给的id之一","ip":"联名对象","product":"参与产品","date":"YYYY-MM-DD","note":"一句周边说明(20字内)"}',
        "brand 只能是：" + brandLine,
        "最多 8 条，按日期从新到旧；搜不到就输出 []，不要编。",
      ].join("\n");
      let acc = "";
      try {
        const r = await os.ask(prompt, {
          onEvent(ev) { if (ev && (ev.kind === "text" || ev.e === "delta") && ev.text) acc += ev.text; },
        });
        const raw = acc || String((r && r.text) || "");
        const list = normalizeCollabJson(raw);
        if (!list.length) {
          state.collabErr = tt.value.collabFail;
          return;
        }
        collabs.splice(0, collabs.length, ...list);
        state.collabAt = Date.now();
        state.collabLive = true;
        await os.storage.set(C_KEY, { at: state.collabAt, list });
        refreshResults();
        os.notify(tr("collabOk", { n: list.length }), "", { type: "success" });
      } catch (e) {
        state.collabErr = tt.value.collabFail;
      } finally {
        state.collabBusy = false;
        os.setStatus(null);
      }
    }

    const source = computed(() => state.source);

    // —— 数据源设置 ——
    async function openSource() {
      const cur = await resolveRemoteUrl();
      const iv = Number(await os.storage.get(IV_KEY, 6));
      state.source.url = cur || "";
      state.source.hours = Number.isFinite(iv) ? iv : 6;
      state.source.current = REMOTE_URL || "";
      state.source.status = "";
      state.source.statusKind = "";
      state.source.open = true;
    }
    function closeSource() {
      state.source.open = false;
      state.source.testing = false;
    }

    // 测试连接：真的走一次 service 拉取，验证地址和 JSON 结构
    async function testSource() {
      const url = String(state.source.url || "").trim();
      if (!/^https?:\/\//.test(url)) {
        state.source.status = tt.value.sourceBadUrl;
        state.source.statusKind = "bad";
        return;
      }
      state.source.testing = true;
      state.source.status = tt.value.sourceTesting;
      state.source.statusKind = "info";
      let ch = null;
      try {
        ch = await os.service.open("milktea-picker", {
          url,
          brands: BRANDS.map((b) => b.id).join(","),
        });
        const res = await new Promise((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error("timeout")), 20000);
          let settled = false;
          const done = (fn, v) => { if (settled) return; settled = true; clearTimeout(timer); fn(v); };
          ch.onData((buf) => {
            let m;
            try { m = JSON.parse(typeof buf === "string" ? buf : new TextDecoder().decode(buf)); } catch { return; }
            if (m.type === "done") done(resolve, m.result);
            else if (m.type === "error") done(reject, new Error(m.message || "fail"));
          });
          ch.onExit(() => done(reject, new Error("exited")));
        });
        state.source.status = tr("sourceOk", { n: res.items.length, v: res.version });
        state.source.statusKind = "ok";
      } catch (e) {
        const msg = String((e && e.message) || e);
        state.source.status = tr("sourceFail", { msg });
        state.source.statusKind = "bad";
      } finally {
        if (ch) { try { ch.close(); } catch { /* ignore */ } }
        state.source.testing = false;
      }
    }

    async function saveSource() {
      const url = String(state.source.url || "").trim();
      if (url && !/^https?:\/\//.test(url)) {
        state.source.status = tt.value.sourceBadUrl;
        state.source.statusKind = "bad";
        return;
      }
      await os.storage.set(URL_KEY, url);
      await os.storage.set(IV_KEY, Number(state.source.hours) || 0);
      // 立刻按新配置拉一次，用户能马上看到效果
      await os.storage.set(LAST_KEY, 0);
      const ok = url ? await autoUpdate(true) : false;
      os.notify(ok ? tt.value.sourceSaved : tt.value.sourceSavedNoData, "", {
        type: ok ? "success" : "warn",
      });
      state.source.open = false;
      refreshResults();
    }

    // —— 分享卡 ——
    function shareData() {
      const b = best.value;
      const now = new Date();
      return {
        pick: b,
        brand: b ? brandOf(b.p.brand) : { name: "", emoji: "" },
        profile,
        summary: summarize(profile),
        weekCount: state.weekCount,
        health: healthNote.value,
        date: now.getFullYear() + "." + (now.getMonth() + 1) + "." + now.getDate(),
      };
    }

    async function paintShare() {
      await Vue.nextTick();
      const cv = canvasEl.value;
      if (!cv) return;
      try {
        drawShareCard(cv, shareData(), { root: appEl.value });
      } catch (e) {
        os.notify(tr("saveFail", { msg: String(e.message || e) }), "", { type: "error" });
      }
    }

    async function openShare() {
      if (!best.value) return;
      share.open = true;
      await paintShare();
    }
    function closeShare() { share.open = false; }
    async function redrawShare() { await paintShare(); }

    async function saveShare() {
      const cv = canvasEl.value;
      if (!cv || share.saving) return;
      share.saving = true;
      try {
        const res = drawShareCard(cv, shareData(), { root: appEl.value });
        const blob = new Blob([b64ToBytes(String(res.dataUrl).split(",")[1])], { type: "image/png" });
        const name = "milktea-" + Date.now() + ".png";
        const up = await os.upload(blob, "generated/milktea/" + name);
        os.notify(tt.value.saved, up.path, { type: "success" });
        os.download(up.path, name);
      } catch (e) {
        os.notify(tr("saveFail", { msg: String(e.message || e) }), "", { type: "error" });
      } finally {
        share.saving = false;
      }
    }

    function setupShell() {
      os.setSub(tt.value.sub);
      const stop = Vue.watch(() => os.lang, () => os.setSub(tt.value.sub));
      dispose.add(() => stop());
      dispose.add(os.shortcuts.add("mod+enter", confirmPick));
      dispose.add(os.shortcuts.add("mod+b", openDice));
      dispose.add(() => { while (timers.length) clearTimeout(timers.pop()); });
    }

    onMounted(async () => {
      state.autoSlot = autoTime();
      profile.time = state.autoSlot;
      await loadMemory();
      refreshResults();
      setupShell();
      await loadCollabCache();
      // 远程优先且自动更新：静默拉取，失败就沿用本地快照，不弹任何提示
      if (await resolveRemoteUrl()) {
        const ok = await autoUpdate(false);
        // 远程失败且完全没有数据时，后台用 AI 补一次（有数据就不打扰）
        if (!ok && !collabs.length) setTimeout(() => { refreshCollabs(false); }, 1200);
      } else {
        setTimeout(() => { refreshCollabs(false); }, 1200);
      }
      state.weekKeyCache = weekKey();
      const timer = setInterval(tickWeek, 60000);
      dispose.add(() => clearInterval(timer));

      // 自动更新轮询：界面一直开着时，每 30 分钟检查是否到点（真的到点才请求网络）
      if (AUTO_INTERVAL_MS) {
        const autoTimer = setInterval(() => { autoUpdate(false); }, TICK_MS);
        dispose.add(() => clearInterval(autoTimer));
      }
    });
    if (typeof window !== "undefined") {
      setTimeout(async () => {
        try {
          const el = appEl.value;
          if (!el) return;
          const out = [];
          const sels = [".ill-cup", ".ill-fruit", ".ill-boba", ".ill-candy", ".ill-hearts", ".ill-sparkle"];
          for (const sel of sels) {
            const n = el.querySelector(sel);
            if (!n) { out.push(sel + "=缺失"); continue; }
            const r = n.getBoundingClientRect();
            const cs = getComputedStyle(n);
            out.push(sel + " x=" + Math.round(r.x) + " y=" + Math.round(r.y) +
              " w=" + Math.round(r.width) + " op=" + cs.opacity + " z=" + cs.zIndex + " vis=" + cs.visibility);
          }
          await os.writeText("debug/ill2.txt", out.join("\n"));
        } catch (e) {
          try { await os.writeText("debug/ill2.txt", "ERR " + e.message); } catch (_) {}
        }
      }, 1200);
    }
    onBeforeUnmount(() => dispose.run());

    return {
      os, tt, state, profile, picks, dice, share, brands, weekCount, collabs,
      appEl, bodyEl, shareCanvas: canvasEl,
      best, alts, summaryText, greetTitle, greetSub, collabSub, collabEmpty, healthNote,
      hasAlts, topReasons, hasWarns, hasCollabs, noBrandPicked, weekLabel, brandOn,
      rankedBrands, catName, focusBrand, pickedItem, ctaLabel, calClass, autoSlot, reasonOf, showPickedBar, moodClass, isDay,
      bubbleStyle, collabThumb, adoptPhoto, onImgError, dialAngle, dialSlotStyle, autoSlotLabel, dialTick, moreSummary,
      priceRange, topItem,
      searchHits, pickSearch, onSearchBlur, openAdopted, closeAdopted, removeAdopted, clearAdopted, reorderAdopted,
      toggleTaste, pickPurpose, catLabel, tasteLabel, memory, clearMemory,
      brandName, brandOf, photoUrl, pick, toggleBrand, clearBrands, promoteAlt, shuffle, selectCard,
      pickCollab, refreshResults, confirmPick, refreshCollabs,
      source, openSource, closeSource, testSource, saveSource,
      openDice, closeDice, rollDice, acceptDice, openShare, closeShare, redrawShare, saveShare,
      quiz, quizTotal, quizQ, quizPct, quizResult, quizResultKeyList, quizResultPicks, quizRemembered, quizLast,
      openQuiz, closeQuiz, startQuiz, answerQuiz, quizBack, quizUseNow, quizRemember, quizForget
    };
  };
}

export default {
  styles: STYLES,
  mount(ctx) {
    os = ctx.os;
    Vue = ctx.Vue;
    const app = Vue.createApp({ setup: makeSetup(), template: TEMPLATE });
    app.mount(ctx.el);
    return () => { app.unmount(); os = null; Vue = null; };
  },
  async selfTest({ os: testOs, assert, mock }) {
    await assert.case("storage-round", async () => {
      await testOs.storage.set(W_KEY, { key: "2026-W49", count: 2 });
      const w = await testOs.storage.get(W_KEY, null);
      assert.equal(w.count, 2);
    });
    await assert.case("night-no-caffeine", async () => {
      const r = recommend({ ...DEFAULT_PROFILE, time: "night" }, PRODUCTS, [], { limit: 3 });
      assert.equal(r.picks.length, 3);
      const maxCaf = Math.max(...r.picks.map((s) => s.p.caf));
      assert.ok(maxCaf <= 30, "night picks stay low caffeine, got " + maxCaf);
    });
    await assert.case("cold-needs-hot", async () => {
      const r = recommend({ ...DEFAULT_PROFILE, weather: "cold", body: "cold" }, PRODUCTS, [], { limit: 3 });
      assert.ok(r.picks.every((s) => s.temp === "热饮"), "cold day should recommend hot drinks");
    });
    await assert.case("budget-filter", async () => {
      const r = recommend({ ...DEFAULT_PROFILE, ...budgetRange("b0") }, PRODUCTS, [], { limit: 3 });
      assert.ok(r.picks.every((s) => s.p.price <= 10), "all picks must fit the budget");
    });
    await assert.case("photo-mapping", async () => {
      const seen = {};
      for (const p of PRODUCTS) {
        const path = photoPath(p);
        assert.ok(/^assets\/(products\/)?[a-z0-9-]+\.jpg$/.test(path), "bad photo path: " + path);
        seen[path] = (seen[path] || 0) + 1;
      }
      assert.ok(Object.keys(seen).length >= 10, "should cover 10+ distinct images");
      // 每款都要有能落地的图（专属图或品类图）
      for (const p of PRODUCTS) assert.ok(p.img, "missing product image: " + p.id);
    });
    await assert.case("brand-meta", async () => {
      for (const b of BRANDS) {
        assert.ok(b.specialty && b.desc && b.hot, "brand meta missing: " + b.id);
      }
      for (const p of PRODUCTS) {
        assert.ok(p.feature && p.ing && p.ing.length && p.sales > 0, "product meta missing: " + p.id);
      }
    });
    await assert.case("sales-weighted", async () => {
      const r = recommend({ ...DEFAULT_PROFILE }, PRODUCTS, [], { limit: 3 });
      const avg = r.picks.reduce((s, x) => s + x.p.sales, 0) / r.picks.length;
      assert.ok(avg > 200, "top picks should be bestsellers, avg sales=" + Math.round(avg));
    });
    await assert.case("snapshot-valid", async () => {
      assert.ok(COLLABS.length >= 6, "should ship real collab snapshot");
      for (const c of COLLABS) {
        assert.ok(BRANDS.some((b) => b.id === c.brand), "unknown brand: " + c.brand);
        assert.match(String(c.date), /^\d{4}-\d{2}-\d{2}$/);
        assert.ok(String(c.ip || "").length > 0);
      }
    });
    await assert.case("budget-range-strict", async () => {
      for (const b of ["b0", "b1", "b2", "b3"]) {
        const range = budgetRange(b);
        const r = recommend({ ...DEFAULT_PROFILE, ...range }, PRODUCTS, [], { limit: 3 });
        assert.equal(r.picks.length, 3, "should always fill 3 picks for " + b);
        for (const s of r.picks) {
          assert.ok(s.p.price >= range.budgetMin && s.p.price <= range.budgetMax,
            b + " out of range: " + s.p.name + " ¥" + s.p.price);
        }
      }
    });
    await assert.case("collab-json", async () => {
      const txt = '```json\n[{"brand":"heytea","ip":"合味道","product":"生打椰拉面","date":"2026-11-13","note":"联名杯套"},{"brand":"不存在","ip":"x"}]\n```';
      const list = normalizeCollabJson(txt);
      assert.equal(list.length, 1, "invalid brand should be dropped");
      assert.equal(list[0].brand, "heytea");
      assert.equal(list[0].date, "2026-11-13");
    });
    await assert.case("collab-ask-mock", async () => {
      mock.ask(async (_p, opts) => {
        opts?.onEvent?.({ kind: "text", text: '[{"brand":"chagee","ip":"逆水寒手游","date":"2026-11-27","note":"28家主题店"}]' });
        return { sid: "t", text: "", files: [], tools: [] };
      });
      let acc = "";
      await testOs.ask("x", { onEvent(ev) { acc += ev.text || ""; } });
      assert.equal(normalizeCollabJson(acc).length, 1);
    });
    await assert.case("temps-valid", async () => {
      for (const p of PRODUCTS) {
        assert.ok(Array.isArray(p.temps) && p.temps.length > 0, "temps missing: " + p.id);
        assert.ok(p.temps.every((t) => t === "ice" || t === "hot"), "bad temp: " + p.id);
      }
      const am = PRODUCTS.find((p) => p.id === "lk-americano");
      assert.deepEqual(am.temps, ["ice"]);
      assert.equal(suggestTemp(am, { weather: "cold", body: "cold" }), "正常冰");
    });
    await assert.case("week-count-matches", async () => {
      // 周一与周日边界：周日属于上一周，周一 00:00 起算新一周
      const mon = new Date("2026-11-30T00:00:00"); // 周一
      const sun = new Date("2026-12-06T23:00:00"); // 周日
      const nextMon = new Date("2026-12-07T00:00:00");
      assert.equal(weekKey(mon), weekKey(sun), "Sunday belongs to the same week as its Monday");
      assert.ok(weekKey(nextMon) !== weekKey(sun), "next Monday starts a new week");
      const items = [
        { at: mon.getTime() + 3600e3 }, { at: sun.getTime() },
        { at: nextMon.getTime() + 3600e3 },
      ];
      const start = weekStart(sun).getTime();
      assert.equal(items.filter((x) => x.at >= start && x.at < nextMon.getTime()).length, 2);
    });
    await assert.case("pref-memory", async () => {
      const adopted = [
        { id: "heytea-grape-1", brandId: "heytea", price: 25, cat: "fruittea" },
        { id: "heytea-slim-2", brandId: "heytea", price: 19, cat: "fruittea" },
        { id: "cbd-yangzhi-3", brandId: "chabaidao", price: 19, cat: "mango" },
      ];
      const mem = deriveMemory(adopted, PRODUCTS);
      assert.ok(mem && mem.count === 3, "memory should count picks");
      assert.equal(mem.brands[0], "heytea", "most picked brand first");
      assert.ok(mem.avgPrice > 0);
      assert.equal(deriveMemory([], PRODUCTS), null, "empty should be null");
    });
    await assert.case("advanced-prefs", async () => {
      const base = { ...DEFAULT_PROFILE, budgetMin: 0, budgetMax: 999 };
      const sour = recommend({ ...base, tastes: ["sour"], purpose: "digest" }, PRODUCTS, [], { limit: 3 });
      assert.ok(sour.picks.length === 3);
      assert.ok(sour.picks.every((x) => x.p.sour >= 3), "sour preference should pick sour drinks");
      const focus = recommend({ ...base, purpose: "focus" }, PRODUCTS, [], { limit: 3 });
      // 首选必须够提神；后面两杯允许是较轻的备选
      assert.ok(focus.picks[0].p.caf >= 90, "focus top pick should be high-caffeine, got " + focus.picks[0].p.caf);
      assert.ok(focus.picks.every((x) => x.p.caf >= 30), "no zero-caffeine in focus picks");
      const fresh = recommend({ ...base, novelty: "new" }, PRODUCTS, [], { limit: 3 });
      assert.ok(fresh.picks.some((x) => x.p.isNew), "novelty=new should surface a new item");
    });
    await assert.case("per-product-tip", async () => {
      const tips = new Set(PRODUCTS.map((p) => p.tip));
      assert.equal(tips.size, PRODUCTS.length, "every product needs its own tip");
    });
    await assert.case("quiz-persona", async () => {
      // 题库结构
      assert.ok(QUIZ.length === 10, "quiz should have 10 questions");
      for (const q of QUIZ) assert.equal(q.opts.length, 4, "each question has 4 options");
      // 计分：全选 A → 应有合法人格结果
      const allA = QUIZ.map((q) => q.opts[0]);
      const r1 = scoreQuiz(allA);
      assert.ok(PERSONAS[r1.persona], "scoreQuiz should return a valid persona");
      assert.ok(PERSONA_ORDER.indexOf(r1.persona) >= 0);
      // 每个选项都指向合法人格
      for (const q of QUIZ) for (const o of q.opts) assert.ok(PERSONAS[o.p], "bad option persona: " + o.p);
      // 6 个结果都可达（合并所有选项的 p）
      const reach = new Set();
      for (const q of QUIZ) for (const o of q.opts) reach.add(o.p);
      assert.equal(reach.size, 6, "all six personas must be reachable");
      // 人格计入推荐：清茶人格下，前三杯应落在纯茶/轻乳茶
      const base = { ...DEFAULT_PROFILE, budgetMin: 0, budgetMax: 999, persona: "tea" };
      const rec = recommend(base, PRODUCTS, [], { limit: 3 });
      assert.ok(rec.picks.some((x) => x.p.cat === "puretea" || x.p.cat === "lightmilk"), "tea persona should surface tea/light-milk");
      const recLemon = recommend({ ...base, persona: "lemon" }, PRODUCTS, [], { limit: 3 });
      assert.ok(recLemon.picks.some((x) => x.p.cat === "lemontea" || x.p.cat === "yakult"), "lemon persona should surface lemon/yakult");
      // 记忆持久化：写入 → 读回
      await testOs.storage.set(Q_KEY, "coffee");
      const saved = await testOs.storage.get(Q_KEY, "");
      assert.equal(saved, "coffee");
      await testOs.storage.set(Q_KEY, "");
    });
  },
};
