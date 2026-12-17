// 推荐引擎：纯函数、无 DOM、无网络。输入偏好档案，输出打分排序后的推荐与理由。
import { brandOf, heatOf, canHot, canIce } from "./data.js";
import { PERSONAS } from "./quiz.js";

export const TIMES = ["morning", "afternoon", "evening", "night"];
export const FOODS = ["none", "oily", "spicy", "sweet", "light"];
export const WEATHERS = ["hot", "mild", "cold", "rain"];
export const BODIES = ["fine", "sleepy", "cold", "throat", "stomach"];

// 预算档：max 为上限（含），min 为下限
export const BUDGETS = [
  { id: "b0", max: 10, label: "10 元以内", labelEn: "Under ¥10" },
  { id: "b1", max: 16, label: "10–16 元", labelEn: "¥10–16" },
  { id: "b2", max: 22, label: "16–22 元", labelEn: "¥16–22" },
  { id: "b3", max: 999, label: "22 元以上 / 不限", labelEn: "¥22+ / any" },
];

export function budgetRange(id) {
  const i = BUDGETS.findIndex((b) => b.id === id);
  if (i < 0 || i === BUDGETS.length - 1) return { budgetMin: 0, budgetMax: 999 }; // 最后一档 = 不限
  return {
    budgetMin: i === 0 ? 0 : BUDGETS[i - 1].max,
    budgetMax: BUDGETS[i].max,
  };
}

const has = (tags, t) => Array.isArray(tags) && tags.indexOf(t) >= 0;

// 单款打分：返回 { score, reasons[], warnings[], sugar, temp, collab? }
export function scoreProduct(p, profile, collabs, lang) {
  const en = lang === "en";
  const T = (zh, enText) => (en ? enText : zh);
  const reasons = [];
  const warnings = [];
  let score = 50;

  const time = profile.time || "afternoon";
  const food = profile.food || "none";
  const weather = profile.weather || "mild";
  const body = profile.body || "fine";
  const coldLike = has(p.tags, "热饮友好") || (p.temps || []).indexOf("hot") >= 0;

  // —— 时间段：咖啡因 ——
  if (time === "morning") {
    if (p.caf >= 90) { score += 14; reasons.push({ i: "☀️", t: T("上午正是喝咖啡因的好时候，提神不耽误睡觉", "Morning is the right window for caffeine — a lift without hurting sleep") }); }
    else if (p.caf >= 40) { score += 6; reasons.push({ i: "🌤️", t: T("上午喝点轻咖啡因刚好醒神", "A light caffeine hit is fine before noon") }); }
  } else if (time === "afternoon") {
    const wantFocus = profile.purpose === "focus";
    if (p.caf >= 120) { score -= wantFocus ? 0 : 12; }
    else if (p.caf >= 90) { score -= wantFocus ? 0 : 5; }
    if (wantFocus && p.caf >= 90) { score += 8; reasons.push({ i: "⚡", t: T("你要提神，这杯咖啡因够", "You asked to wake up — this one delivers") }); }
  } else {
    // 下午 4 点后 / 晚上：高咖啡因直接压分
    if (p.caf > 60) { score -= 34; warnings.push({ type: "caf", t: T("咖啡因约 " + p.caf + "mg，这个点喝容易睡不着", "~" + p.caf + "mg caffeine — too late for good sleep") }); }
    else if (p.caf > 25) { score -= 14; }
    else if (p.caf <= 10) { score += 14; reasons.push({ i: "🌙", t: T("几乎无咖啡因，晚上喝也不影响入睡", "Barely any caffeine, so your sleep stays intact") }); }
    else { score += 4; }
  }

  // —— 当天吃了什么 ——
  if (food === "oily") {
    if (p.light >= 4) { score += 15; reasons.push({ i: "🍃", t: T("油腻之后要清爽，" + p.name + " 一口就把嘴里刮干净", "You had something greasy — " + p.name + " cuts right through it") }); }
    if (has(p.tags, "解辣")) score += 4;
    if (p.rich >= 4) score -= 10;
  } else if (food === "spicy") {
    if (has(p.tags, "解辣") || has(p.tags, "果酸")) { score += 16; reasons.push({ i: "🌶️", t: T("刚吃完辣的，酸甜解辣最救命", "After spicy food, sour-sweet is the real rescue") }); }
    if (p.rich >= 4) score -= 8;
  } else if (food === "sweet") {
    if (p.light >= 4 || has(p.tags, "纯茶")) { score += 14; reasons.push({ i: "🍰", t: T("甜点已经够了，来杯清茶收个尾", "Dessert was sweet enough — a clean tea finishes it") }); }
    if (p.rich >= 5) { score -= 12; warnings.push({ type: "sugar", t: T("今天甜食已偏多，这杯如果再全糖会超量", "Already had sweets; keep this one low-sugar") }); }
  } else if (food === "light") {
    if (p.rich >= 3) { score += 8; reasons.push({ i: "🍚", t: T("今天吃得清淡，可以奖励自己一杯有奶感的", "A light day earns you something milky") }); }
  }

  // —— 天气 ——
  if (weather === "hot") {
    if ((p.temps || []).indexOf("ice") >= 0) { score += 11; }
    if ((p.temps || []).indexOf("hot") >= 0 && (p.temps || []).length === 1) score -= 20;
  } else if (weather === "cold") {
    if (canHot(p)) { score += 12; }
    else { score -= 26; } // 只做冰饮的产品，冷天直接降权
    if (has(p.tags, "热饮友好")) score += 4;
  } else if (weather === "rain") {
    if (canHot(p)) { score += 7; }
    else score -= 10;
  }

  // —— 身体状态 ——
  if (body === "cold" || body === "throat") {
    if (canHot(p)) { score += 18; reasons.push({ i: "🍵", t: T("这款能做热的，身体不舒服时喝温的更舒服", "This one comes hot — kinder on your throat") }); }
    else { score -= 40; warnings.push({ type: "temp", t: T("这款只能做冰的，现在这个状态别喝", "This one is iced only — skip it for now") }); }
    if (has(p.tags, "蜂蜜") || has(p.tags, "去火")) score += 8;
    if (has(p.tags, "咖啡")) score -= 10;
  } else if (body === "sleepy") {
    if (p.caf >= 90) { score += 12; reasons.push({ i: "⚡", t: T("困得不行就靠这杯咖啡因续一下", "Running on empty — this one has the caffeine to help") }); }
    else if (p.caf <= 10) score -= 6;
  } else if (body === "stomach") {
    if (p.caf >= 90) { score -= 16; }
    if (has(p.tags, "纯茶") || has(p.tags, "去火")) { score += 8; reasons.push({ i: "🫖", t: T("胃不太舒服就喝温和的茶底，别上浓缩", "An unsettled stomach prefers gentle tea over espresso") }); }
    if (p.rich >= 5) score -= 6;
  }

  // —— 预算：超预算直接出局 ——
  const max = profile.budgetMax == null ? 999 : profile.budgetMax;
  const min = profile.budgetMin == null ? 0 : profile.budgetMin;
  // 超出上限或低于用户所选档位的下限，都直接出局
  if (p.price > max || p.price < min) { score -= 999; }
  else {
    if (max < 999 && p.price <= max && p.price > max - 6) { score += 5; reasons.push({ i: "💰", t: T("¥" + p.price + "，刚好踩在你的预算里", "¥" + p.price + " — right inside your budget") }); }
    if (min > 0) score += 5;
  }

  // —— 偏好店家：命中加分，未命中不排除（用户偏好的店没有合适款时仍给别的选择） ——
  const brands = Array.isArray(profile.brands) ? profile.brands : [];
  if (brands.length) {
    if (brands.indexOf(p.brand) >= 0) { score += 16; reasons.push({ i: "🏬", t: T("就是你常去的 " + brandOf(p.brand).name, "From a shop you already like: " + brandOf(p.brand).name) }); }
    else score -= 4;
  }

  // —— 联名 ——
  let collab = null;
  const list = Array.isArray(collabs) ? collabs : [];
  for (const c of list) {
    if (c.brand === p.brand) { collab = c; break; }
  }
  if (collab) {
    if (profile.wantsCollab) {
      score += 13;
      reasons.push({ i: collab.emoji || "🎁", t: T("正在和" + collab.ip + "联名，" + (collab.note || "有周边"), "In a collab with " + collab.ip + " — " + (collab.note || "merch included")) });
    } else {
      score += 2;
    }
  } else if (profile.wantsCollab) {
    score -= 6;
  }

  // —— 销量热度：热销款更可能合口味，但只作次要权重 ——
  const heat = heatOf(p);
  if (heat >= 0.6) {
    score += 9;
    reasons.push({ i: "🔥", t: T("月销约 " + p.sales + " 万杯，是这家的主力款", "~" + p.sales + "0k cups a month — a bestseller") });
  } else if (heat >= 0.3) {
    score += 4;
  }

  // —— 配料干净（健康诉求） ——
  if (has(p.tags, "配料干净") && (body === "stomach" || food === "sweet")) {
    score += 6;
    reasons.push({ i: "🌿", t: T("配料表干净，只有茶、果汁和果肉", "Short ingredient list — tea, juice, fruit") });
  }

  // —— 奶茶人格（可选）：软加权，人格品类优先但仍受安全规则约束 ——
  const persona = profile.persona && PERSONAS[profile.persona] ? PERSONAS[profile.persona] : null;
  if (persona) {
    const inCat = (persona.cats || []).indexOf(p.cat) >= 0;
    if (inCat) {
      score += 36;
      reasons.push({ i: "🎉", t: T("和你的奶茶人格「" + persona.name + "」很搭", "Pairs with your milk-tea persona: " + persona.nameEn) });
    } else {
      score -= 8;
    }
  }

  // —— 进阶：口味倾向（甜/酸/苦/清爽）——
  const tastes = Array.isArray(profile.tastes) ? profile.tastes : [];
  if (tastes.length) {
    let hit = 0;
    if (tastes.indexOf("sweet") >= 0 && p.sweet >= 4) hit++;
    if (tastes.indexOf("sour") >= 0 && p.sour >= 4) hit++;
    if (tastes.indexOf("bitter") >= 0 && p.bitter >= 4) hit++;
    if (tastes.indexOf("fresh") >= 0 && p.fresh >= 4) hit++;
    if (tastes.indexOf("rich") >= 0 && p.rich >= 4) hit++;
    if (hit) {
      score += 10 * hit;
      reasons.push({ i: "🎯", t: T("口感正好是你想要的", "Matches the taste you asked for") });
    } else {
      score -= 8;
    }
  }

  // —— 进阶：目的（提神/解腻/换口味/犒劳/顶饱）——
  const purpose = profile.purpose || "";
  if (purpose) {
    const ps = Array.isArray(p.purpose) ? p.purpose : [];
    if (ps.indexOf(purpose) >= 0) {
      score += 14;
      reasons.push({ i: "✨", t: T(purposeReason(purpose), "Fits your goal") });
    } else {
      score -= 6;
    }
    // 要提神却几乎没咖啡因：直接沉底
    if (purpose === "focus" && p.caf < 40) score -= 45;
  }

  // —— 进阶：经典 or 新品 ——
  if (profile.novelty === "new" && !p.isNew) score -= 12;
  if (profile.novelty === "new" && p.isNew) { score += 10; reasons.push({ i: "🆕", t: T("这款是近半年上的新品", "A recent release") }); }
  if (profile.novelty === "classic" && p.isNew) score -= 8;
  if (profile.novelty === "classic" && !p.isNew && (Number(p.sales) || 0) >= 400) score += 6;

  // —— 偏好记忆：用户常点的口味/品牌/价位，占次要权重 ——
  const memo = profile.memory || null;
  if (memo) {
    const mb = Array.isArray(memo.brands) ? memo.brands : [];
    if (mb.length && mb.indexOf(p.brand) >= 0) score += 6;
    const mc = Array.isArray(memo.cats) ? memo.cats : [];
    if (mc.length && mc.indexOf(p.cat) >= 0) score += 7;
    if (Array.isArray(memo.tastes)) {
      let mh = 0;
      if (memo.tastes.indexOf("sweet") >= 0 && p.sweet >= 4) mh++;
      if (memo.tastes.indexOf("sour") >= 0 && p.sour >= 4) mh++;
      if (memo.tastes.indexOf("bitter") >= 0 && p.bitter >= 4) mh++;
      if (memo.tastes.indexOf("fresh") >= 0 && p.fresh >= 4) mh++;
      if (memo.tastes.indexOf("rich") >= 0 && p.rich >= 4) mh++;
      score += Math.min(9, mh * 4);
    }
    if (memo.maxPrice && p.price > memo.maxPrice + 6) score -= 5;
  }

  // —— 健康扣分（不阻断，只降序并出提示） ——
  if (p.cal >= 400) { score -= 6; warnings.push({ type: "cal", t: T("热量约 " + p.cal + " kcal，今天主食可以少一口", "~" + p.cal + " kcal — go easy on staples today") }); }
  const same = (profile.lastBrand === p.brand ? 1 : 0);
  if (same && !brands.length) { score -= 3; }

  const sugar = suggestSugar(p, body);
  const temp = suggestTemp(p, profile);
  return { score, reasons, warnings, sugar, temp, collab };
}

function purposeReason(purpose) {
  const m = {
    focus: "这款咖啡因够，正好提神",
    digest: "清爽解腻，重口之后正合适",
    switch: "换个口味，不会和平时喝的重样",
    treat: "想犒劳自己就该来点浓的",
    full: "料足顶饱，一杯能顶一阵",
  };
  return m[purpose] || "符合你这次的目的";
}

export function suggestSugar(p, body) {
  if (has(p.tags, "无糖可选")) return "无糖";
  if (body === "stomach" && p.caf >= 90) return "无糖";
  if (p.rich >= 5) return "三分糖";
  if (p.light >= 5) return "三分糖";
  if (p.rich >= 4) return "五分糖";
  return "五分糖";
}

export function suggestTemp(p, profile) {
  const hot = canHot(p);
  const ice = canIce(p);
  const wantsHot = profile.weather === "cold" || profile.weather === "rain" || profile.body === "cold" || profile.body === "throat";
  const wantsIce = profile.weather === "hot" && !wantsHot;
  if (!hot && ice) return "正常冰";        // 只做冰的（如冰美式）
  if (hot && !ice) return "热饮";          // 只做热的
  if (wantsHot) return "热饮";
  if (wantsIce) return "正常冰";
  return "少冰";
}

// 主推荐：返回排序后的若干条（默认 3 条），并做品牌/价位去重，避免三杯全是同一家
export function recommend(profile, products, collabs, opts) {
  const o = opts || {};
  const lang = o.lang || "zh-CN";
  const limit = o.limit || 3;
  const list = Array.isArray(products) ? products : [];
  const scored = [];
  for (const p of list) {
    const r = scoreProduct(p, profile, collabs, lang);
    if (r.score <= -900) continue; // 超预算
    scored.push({ p, ...r });
  }
  scored.sort((a, b) => b.score - a.score || a.p.price - b.p.price);

  // 选 3 杯：先保证不同店（同店第二杯压分），不够再用同店补足
  const picked = [];
  const usedBrand = {};
  const deferred = [];
  for (const s0 of scored) {
    if (picked.length >= limit) break;
    const s = { ...s0 };
    if (usedBrand[s.p.brand]) { deferred.push(s); continue; }
    if (picked.length && s.score < picked[picked.length - 1].score - 45) { deferred.push(s); continue; }
    usedBrand[s.p.brand] = 1;
    picked.push(s);
  }
  for (const s of deferred) {
    if (picked.length >= limit) break;
    if (picked.indexOf(s) >= 0) continue;
    if (s.score < picked[0].score - 45) continue;
    picked.push(s);
  }
  picked.sort((a, b) => b.score - a.score || a.p.price - b.p.price);
  // 预算内候选太少时放宽到全部产品兜底，保证一定有结果
  if (!picked.length) {
    const fallback = list.slice(0, limit).map((p) => ({ p, score: 1, reasons: [{ i: "🧋", t: lang === "en" ? "A safe everyday pick" : "稳妥的日常一杯" }], warnings: [], sugar: "五分糖", temp: "少冰", collab: null }));
    return { picks: fallback, total: list.length, matched: 0, relaxed: true };
  }
  return { picks: picked, total: list.length, matched: scored.length, relaxed: false };
}

// 盲盒：在预算内随机一款（可选只看偏好店家）
// 从已选记录推导偏好记忆：常点的品牌 / 品类 / 口味倾向 / 价位
export function deriveMemory(adopted, products) {
  const list = Array.isArray(adopted) ? adopted.slice(0, 20) : [];
  if (!list.length) return null;
  const brandCount = {}, catCount = {};
  let maxPrice = 0, sum = 0;
  const tasteScore = { sweet: 0, sour: 0, bitter: 0, fresh: 0, rich: 0 };
  for (const a of list) {
    brandCount[a.brandId] = (brandCount[a.brandId] || 0) + 1;
    const p = (products || []).find((x) => x.id === String(a.id || "").replace(/-\d+$/, ""));
    const cat = p ? p.cat : a.cat;
    if (cat) catCount[cat] = (catCount[cat] || 0) + 1;
    if (p) {
      if (p.sweet >= 4) tasteScore.sweet++;
      if (p.sour >= 4) tasteScore.sour++;
      if (p.bitter >= 4) tasteScore.bitter++;
      if (p.fresh >= 4) tasteScore.fresh++;
      if (p.rich >= 4) tasteScore.rich++;
    }
    maxPrice = Math.max(maxPrice, Number(a.price) || 0);
    sum += Number(a.price) || 0;
  }
  const top = (obj, n) => Object.entries(obj).sort((x, y) => y[1] - x[1]).slice(0, n).map(([k]) => k);
  return {
    count: list.length,
    brands: top(brandCount, 3),
    cats: top(catCount, 3),
    tastes: Object.entries(tasteScore).filter(([, v]) => v >= Math.max(2, list.length * 0.3)).map(([k]) => k),
    maxPrice,
    avgPrice: Math.round(sum / list.length),
  };
}

export function blindPick(profile, products) {
  const max = profile.budgetMax == null ? 999 : profile.budgetMax;
  const brands = Array.isArray(profile.brands) ? profile.brands : [];
  let pool = (products || []).filter((p) => p.price <= max);
  if (brands.length) {
    const own = pool.filter((p) => brands.indexOf(p.brand) >= 0);
    if (own.length) pool = own;
  }
  if (!pool.length) pool = products || [];
  if (!pool.length) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

// 结果摘要：给健康计数卡与分享卡用
export function summarize(profile) {
  const parts = [];
  if (profile.time === "morning") parts.push("上午");
  else if (profile.time === "afternoon") parts.push("下午");
  else parts.push("晚上");
  if (profile.food === "oily") parts.push("吃了油腻");
  else if (profile.food === "spicy") parts.push("吃了辣");
  else if (profile.food === "sweet") parts.push("吃了甜食");
  else if (profile.food === "light") parts.push("吃得清淡");
  if (profile.weather === "hot") parts.push("天气热");
  else if (profile.weather === "cold") parts.push("天气冷");
  else if (profile.weather === "rain") parts.push("下雨天");
  if (profile.body === "cold") parts.push("有点感冒");
  else if (profile.body === "throat") parts.push("嗓子不舒服");
  else if (profile.body === "sleepy") parts.push("犯困");
  else if (profile.body === "stomach") parts.push("胃不舒服");
  return parts.join(" · ");
}
