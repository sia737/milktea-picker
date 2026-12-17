// 联名数据远程拉取服务
// 应用内 fetch 受同源限制只能读包内资源，因此联网由本 service（独立 Node 子进程，沙箱允许出网）承担。
// 协议：app 端 os.service.open 打开 channel → service 拉取 → push { type, ... } → exit
import https from "node:https";
import http from "node:http";
import { URL } from "node:url";

const TIMEOUT_MS = 12000;
const MAX_BYTES = 512 * 1024; // 联名数据是纯文本清单，超过 512KB 视为异常

function push(svc, ch, obj) {
  svc.send(ch, JSON.stringify(obj));
}

// ---- 安全段：只允许 https（http 仅本地调试），拒绝内网/回环地址 ----
function assertSafeUrl(raw) {
  let u;
  try {
    u = new URL(String(raw || ""));
  } catch {
    throw new Error("invalid url");
  }
  if (!/^https?:$/.test(u.protocol)) throw new Error("only http(s) allowed");
  const host = u.hostname.toLowerCase();
  // 拒绝回环、链路本地、私有网段：避免被当成探测本机的跳板
  if (
    host === "localhost" ||
    host === "0.0.0.0" ||
    host === "[::1]" ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^169\.254\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  ) {
    throw new Error("private host denied");
  }
  return u;
}

function fetchText(u, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 3) return reject(new Error("too many redirects"));
    const mod = u.protocol === "https:" ? https : http;
    const req = mod.get(
      u,
      {
        headers: {
          // 用普通 UA，部分静态托管会对空 UA 直接 403
          "user-agent": "VanorApp-MilkTeaPicker/1.0 (+collab-data)",
          accept: "application/json, text/plain, */*",
          "cache-control": "no-cache",
        },
      },
      (res) => {
        const code = res.statusCode || 0;
        if (code >= 300 && code < 400 && res.headers.location) {
          res.resume();
          let next;
          try {
            next = new URL(res.headers.location, u);
          } catch {
            return reject(new Error("bad redirect"));
          }
          return resolve(fetchText(next, redirects + 1));
        }
        if (code !== 200) {
          res.resume();
          return reject(new Error("http " + code));
        }
        let size = 0;
        const chunks = [];
        res.on("data", (c) => {
          size += c.length;
          if (size > MAX_BYTES) {
            req.destroy();
            reject(new Error("payload too large"));
            return;
          }
          chunks.push(c);
        });
        res.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
        res.on("error", reject);
      }
    );
    req.on("error", reject);
    req.setTimeout(TIMEOUT_MS, () => {
      req.destroy();
      reject(new Error("timeout"));
    });
  });
}

// ---- 数据校验：远程 JSON 是不可信输入，逐字段清洗后再交给前端 ----
function cleanItem(raw, brandIds) {
  if (!raw || typeof raw !== "object") return null;
  const brand = String(raw.brand || "").trim();
  if (!brandIds.has(brand)) return null; // 品牌必须在已知清单内，防注入未知 id
  const ip = String(raw.ip || "").trim().slice(0, 40);
  if (!ip) return null;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(String(raw.date || "")) ? String(raw.date) : "";
  if (!date) return null;
  return {
    brand,
    ip,
    product: String(raw.product || "").trim().slice(0, 60),
    date,
    note: String(raw.note || "").trim().slice(0, 80),
  };
}

function cleanPayload(text, brandIds) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("invalid json");
  }
  // 兼容两种形态：{version, items:[...]} 或直接是数组
  const arr = Array.isArray(data) ? data : data && Array.isArray(data.items) ? data.items : null;
  if (!arr) throw new Error("no items");
  const items = arr.map((x) => cleanItem(x, brandIds)).filter(Boolean).slice(0, 40);
  if (!items.length) throw new Error("no valid items");
  items.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const version = Number.isFinite(Number(data && data.version)) ? Number(data.version) : items.length;
  return {
    version,
    updatedAt: String((data && data.updatedAt) || items[0].date),
    items,
  };
}

export default async function start({ createService }) {
  const svc = await createService();

  svc.onOpen(async (ch, args = {}) => {
    try {
      const u = assertSafeUrl(args.url);
      push(svc, ch, { type: "progress", phase: "fetch", message: u.host });

      const text = await fetchText(u);
      // 品牌清单由 App 传入，service 不硬编码业务数据
      const ids = new Set(
        String(args.brands || "")
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean)
      );
      if (!ids.size) throw new Error("no brands");

      const payload = cleanPayload(text, ids);
      push(svc, ch, { type: "done", result: payload });
    } catch (e) {
      push(svc, ch, { type: "error", message: String((e && e.message) || e) });
    } finally {
      svc.exit(ch, 0);
    }
  });
}
