// Cloudflare Pages Function: المسار /api/scan. المنطق في lib/scan.mjs.
// المتطلبات: علم التوافق nodejs_compat (للدالة crypto)، وربط KV باسم QUOTA، والأسرار ANTHROPIC_API_KEY و ACCESS_TOKENS.
import { createHandler } from "../../lib/scan.mjs";

// مخزن العدّاد اليومي فوق Workers KV. ينتهي كل مفتاح بعد يومين فلا يتراكم.
// ملاحظة: KV لا يوفر زيادة ذرّية ومتسق في النهاية، فقد يتجاوز عدد قليل من الطلبات المتزامنة الحد اليومي.
// خط الدفاع الأخير هو سقف الصرف الشهري في حساب مفتاح الخدمة.
export const kvStore = (kv) => ({
  get: (k) => kv.get(k),
  set: (k, v) => kv.put(k, String(v), { expirationTtl: 172800 }),
});

export async function onRequest({ request, env }) {
  const handler = createHandler({
    env,
    getStore: async () => {
      if (!env.QUOTA) throw new Error("QUOTA binding missing"); // يُرفض الطلب (503) بدل المرور بلا حد
      return kvStore(env.QUOTA);
    },
  });
  return handler(request);
}
