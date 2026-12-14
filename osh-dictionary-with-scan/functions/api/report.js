// Cloudflare Pages Function: المسار /api/report. المنطق في lib/report.mjs.
// يستخدم نفس الربط والأسرار: KV باسم QUOTA، و ANTHROPIC_API_KEY، و ACCESS_TOKENS. الحد اليومي: REPORT_DAILY_LIMIT.
import { createHandler } from "../../lib/report.mjs";
import { kvStore } from "./scan.js";

export async function onRequest({ request, env }) {
  const handler = createHandler({
    env,
    getStore: async () => {
      if (!env.QUOTA) throw new Error("QUOTA binding missing");
      return kvStore(env.QUOTA);
    },
  });
  return handler(request);
}
