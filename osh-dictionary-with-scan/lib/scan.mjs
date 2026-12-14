// منطق دالة /api/scan: محايد عن المنصة. تستدعيه functions/api/scan.js على Cloudflare Pages.
import { createHash, timingSafeEqual } from "node:crypto";
import { SYSTEM, USER_TEXT } from "./prompt.mjs";

const MAX_B64 = 6_000_000; // نحو 4.5 ميغابايت بعد الترميز
const TYPES = ["image/jpeg", "image/png", "image/webp"];
const LEVELS = ["high", "medium", "low"];

const json = (o, s = 200) =>
  new Response(JSON.stringify(o), {
    status: s,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

const cut = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : "");

function clean(raw) {
  const a = raw.indexOf("{"), b = raw.lastIndexOf("}");
  if (a < 0 || b < a) throw new Error("no json");
  const o = JSON.parse(raw.slice(a, b + 1));
  const hz = Array.isArray(o.hazards) ? o.hazards.slice(0, 8) : [];
  return {
    scene: cut(o.scene, 300),
    hazards: hz
      .map((h) => ({
        term_en: cut(h && h.term_en, 80),
        severity: LEVELS.includes(h && h.severity) ? h.severity : "medium",
        confidence: LEVELS.includes(h && h.confidence) ? h.confidence : "medium",
        what_seen: cut(h && h.what_seen, 300),
        question_ar: cut(h && h.question_ar, 300),
      }))
      .filter((h) => h.term_en),
    not_assessable: cut(o.not_assessable, 300),
  };
}

const digest = (v) => createHash("sha256").update(String(v)).digest();
// مقارنة بزمن ثابت حتى لا يُستدل على الرمز من زمن الرد
const sameToken = (a, b) => timingSafeEqual(digest(a), digest(b));

export function createHandler(deps = {}) {
  const env = deps.env || {}; // في Cloudflare تأتي المتغيرات والأسرار من env الذي تمرره الدالة
  const fetchFn = deps.fetchFn || fetch;
  // المخزن يُحقن من functions/api/scan.js (Workers KV). بلا مخزن يُرفض الطلب (503) ولا يمرّ بلا حد.
  const loadStore = deps.getStore || (async () => { throw new Error("quota store missing"); });
  const MODEL = env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
  const DAILY = parseInt(env.DAILY_LIMIT || "10", 10);
  // الافتراضي: إن تعذّر عدّاد الحصة يُرفض الطلب (لا نكمل بلا حد). للتجربة فقط: QUOTA_FAIL_OPEN=true
  const FAIL_OPEN = env.QUOTA_FAIL_OPEN === "true";
  // مهلة الاتصال بالنموذج (مللي ثانية). الافتراضي 24000. هي سقف احتياطي حتى نردّ بخطأ واضح (502) ونُعيد المقعد، ولا علاقة لها بحد زمن المعالج (CPU) في Cloudflare.
  const TIMEOUT_MS = Math.min(Math.max(parseInt(env.SCAN_TIMEOUT_MS || "24000", 10) || 24000, 1000), 55000);

  return async (req) => {
    if (req.method !== "POST") return json({ error: "method" }, 405);

    let body;
    try { body = await req.json(); } catch { return json({ error: "bad_json" }, 400); }

    // 1) رمز الاشتراك
    const tokens = (env.ACCESS_TOKENS || "").split(",").map((s) => s.trim()).filter(Boolean);
    const tokenOk = typeof body.token === "string" && tokens.some((t) => sameToken(t, body.token));
    if (!tokens.length || !tokenOk) return json({ error: "unauthorized" }, 401);

    // 2) فحص الصورة
    if (!TYPES.includes(body.mediaType) || typeof body.image !== "string" || !body.image || body.image.length > MAX_B64)
      return json({ error: "bad_image" }, 400);

    // 3) الحد اليومي لكل رمز، ويُحجز المقعد قبل الاتصال بالنموذج ويُرد إن فشل الاتصال
    const day = new Date().toISOString().slice(0, 10);
    const hash = digest(body.token).toString("hex").slice(0, 24);
    const key = hash + ":" + day;
    let store = null, used = 0;
    try {
      store = await loadStore("quota");
      used = parseInt((await store.get(key)) || "0", 10) || 0;
    } catch { store = null; }
    if (!store && !FAIL_OPEN) return json({ error: "quota_unavailable" }, 503);
    if (store && used >= DAILY) return json({ error: "limit" }, 429);
    let reserved = false;
    if (store) { try { await store.set(key, String(used + 1)); reserved = true; } catch { if (!FAIL_OPEN) return json({ error: "quota_unavailable" }, 503); } }
    const refund = async () => { if (reserved) { try { await store.set(key, String(used)); } catch {} } };

    // 4) الاتصال بالنموذج
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    let r;
    try {
      r = await fetchFn("https://api.anthropic.com/v1/messages", {
        method: "POST",
        signal: ctl.signal,
        headers: {
          "content-type": "application/json",
          "x-api-key": env.ANTHROPIC_API_KEY || "",
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: MODEL,
          max_tokens: 1400,
          system: SYSTEM,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: body.mediaType, data: body.image } },
              { type: "text", text: USER_TEXT },
            ],
          }],
        }),
      });
    } catch { await refund(); return json({ error: "upstream" }, 502); } finally { clearTimeout(timer); }

    if (!r.ok) { await refund(); return json({ error: "upstream" }, 502); }

    let out;
    try {
      const data = await r.json();
      const text = (data.content || []).filter((c) => c.type === "text").map((c) => c.text).join("\n");
      out = clean(text);
    } catch { await refund(); return json({ error: "parse" }, 502); }

    // لا نخزّن الصورة؛ العدّاد محجوز مسبقًا، ونسجّل رقم الاستخدام اليومي فقط (بلا محتوى)
    return json(out);
  };
}
