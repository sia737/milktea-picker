// 分享卡：canvas 手绘 1080x1350 竖版卡片（微信/群里发好看）。
// 颜色从宿主 CSS 变量读取（--accent / --fg / --bg-soft …），不写死色值；
// 取不到令牌时用中性 fallback，深浅主题都能看。

function cssVar(root, name, fallback) {
  try {
    if (!root) return fallback;
    const v = getComputedStyle(root).getPropertyValue(name).trim();
    return v || fallback;
  } catch {
    return fallback;
  }
}

function withAlpha(color, alpha) {
  const c = String(color || "").trim();
  if (!c) return "rgba(128,128,128," + alpha + ")";
  if (c.startsWith("#")) {
    let hex = c.slice(1);
    if (hex.length === 3) hex = hex.split("").map((x) => x + x).join("");
    const n = parseInt(hex.slice(0, 6), 16);
    if (!isNaN(n)) return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + alpha + ")";
  }
  const m = c.match(/^rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)/i);
  if (m) return "rgba(" + m[1] + "," + m[2] + "," + m[3] + "," + alpha + ")";
  return c;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const chars = Array.from(String(text || ""));
  const lines = [];
  let line = "";
  for (const ch of chars) {
    const next = line + ch;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = ch;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// data: { pick:{p,sugar,temp,reasons,collab}, profile, summary, weekCount, brand }
export function drawShareCard(canvas, data, opts) {
  const o = opts || {};
  const root = o.root || (canvas && canvas.parentElement);
  const bg = cssVar(root, "--bg-soft", "#fff7ee");
  const bgDeep = cssVar(root, "--bg-raise-2", "#f7e6d2");
  const surface = cssVar(root, "--bg-raise", "#fffdfa");
  const fg = cssVar(root, "--fg", "#3b2a1e");
  const dim = cssVar(root, "--fg-dim", "#6b5647");
  const faint = cssVar(root, "--fg-faint", "#9b8574");
  const accent = cssVar(root, "--accent", "#c98a4b");
  const line = cssVar(root, "--line-strong", "#e3d2bf");

  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const font = cssVar(root, "--font", '"PingFang SC", "Microsoft YaHei", sans-serif');
  const pick = data.pick || {};
  const p = pick.p || {};
  const brand = data.brand || {};

  // 背景：柔和渐变 + 顶部大圆光斑
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, bg);
  grad.addColorStop(1, bgDeep);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.2, 60, 40, W * 0.2, 60, W * 0.8);
  glow.addColorStop(0, withAlpha(accent, 0.22));
  glow.addColorStop(1, withAlpha(accent, 0));
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H * 0.55);

  // 奶泡圆点装饰
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = accent;
  const dots = [[930, 150, 46], [980, 260, 22], [860, 96, 14], [1000, 380, 30], [70, 1230, 26], [130, 1290, 12]];
  for (const [x, y, r] of dots) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 顶部品牌行
  ctx.fillStyle = faint;
  ctx.font = "500 30px " + font;
  ctx.textAlign = "left";
  ctx.fillText("奶茶选择器", 72, 96);
  ctx.textAlign = "right";
  ctx.fillText(data.date || "", W - 72, 96);

  // 主卡片
  const cardX = 60;
  const cardY = 150;
  const cardW = W - 120;
  const cardH = 680;
  ctx.save();
  ctx.shadowColor = withAlpha(fg, 0.18);
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 16;
  roundRect(ctx, cardX, cardY, cardW, cardH, 40);
  ctx.fillStyle = withAlpha(surface, 0.72);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = withAlpha(line, 0.9);
  ctx.lineWidth = 2;
  roundRect(ctx, cardX, cardY, cardW, cardH, 40);
  ctx.stroke();

  // 大 emoji / 首字
  ctx.textAlign = "center";
  ctx.font = "180px " + font;
  ctx.fillStyle = fg;
  ctx.fillText(p.emoji || "🧋", W / 2, cardY + 236);

  // 产品名
  ctx.textAlign = "left";
  ctx.fillStyle = fg;
  ctx.font = "700 62px " + font;
  const nameLines = wrapText(ctx, p.name || "", cardW - 120);
  let ty = cardY + 346;
  for (const l of nameLines.slice(0, 2)) {
    ctx.fillText(l, cardX + 60, ty);
    ty += 72;
  }

  // 店名 + 价格
  ctx.font = "500 34px " + font;
  ctx.fillStyle = dim;
  ctx.fillText((brand.emoji ? brand.emoji + " " : "") + (brand.name || ""), cardX + 60, ty + 8);
  ctx.textAlign = "right";
  ctx.fillStyle = accent;
  ctx.font = "700 44px " + font;
  ctx.fillText("¥" + (p.price == null ? "-" : p.price), cardX + cardW - 60, ty + 8);

  // 参数胶囊
  ctx.textAlign = "left";
  const pills = [pick.temp, pick.sugar, "≈" + (p.cal || 0) + " kcal", "咖啡因 " + (p.caf || 0) + "mg"].filter(Boolean);
  let px = cardX + 60;
  const pyBase = ty + 52;
  ctx.font = "500 28px " + font;
  for (const t of pills) {
    const w = ctx.measureText(t).width + 44;
    if (px + w > cardX + cardW - 60) break;
    roundRect(ctx, px, pyBase, w, 56, 28);
    ctx.fillStyle = withAlpha(accent, 0.14);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.fillText(t, px + 22, pyBase + 38);
    px += w + 14;
  }

  // 推荐理由
  let ry = pyBase + 130;
  ctx.font = "500 32px " + font;
  const reasons = (pick.reasons || []).slice(0, 3);
  ctx.fillStyle = dim;
  for (const r of reasons) {
    const lines = wrapText(ctx, (r.i ? r.i + " " : "") + r.t, cardW - 130);
    for (const l of lines.slice(0, 2)) {
      if (ry > cardY + cardH - 40) break;
      ctx.fillText(l, cardX + 60, ry);
      ry += 46;
    }
  }
  if (!reasons.length) {
    ctx.fillText("🧋 今天就来这一杯，稳。", cardX + 60, ry);
  }

  // 底部摘要
  ctx.textAlign = "left";
  ctx.font = "500 28px " + font;
  ctx.fillStyle = faint;
  const summaryLine = wrapText(ctx, data.summary || "", W - 144);
  let sy = cardY + cardH + 86;
  for (const l of summaryLine.slice(0, 2)) {
    ctx.fillText(l, 72, sy);
    sy += 42;
  }

  // 健康提示
  ctx.font = "500 26px " + font;
  ctx.fillStyle = withAlpha(dim, 0.9);
  const health = data.health || "一天一杯刚好，喝完记得喝水。";
  const hl = wrapText(ctx, health, W - 144);
  for (const l of hl.slice(0, 2)) {
    ctx.fillText(l, 72, sy + 16);
    sy += 38;
  }

  // 页脚
  ctx.textAlign = "center";
  ctx.font = "500 24px " + font;
  ctx.fillStyle = withAlpha(faint, 0.9);
  ctx.fillText("VanorOS · 奶茶选择器", W / 2, H - 56);

  return { width: W, height: H, dataUrl: canvas.toDataURL("image/png") };
}
