# نشر الإصدار 29 على Cloudflare Pages وربطه بـ Supabase

## إعداد GitHub / Cloudflare
- هذا المشروع **Cloudflare Pages** وليس Worker static deploy.
- اترك Build command فارغًا؛ لا توجد خطوة بناء مطلوبة.
- استخدم Deploy command: `npx wrangler pages deploy public`.
- يجب أن يكون مجلدا `public/` و`functions/` وملف `wrangler.toml` في جذر المشروع نفسه.
- إذا كانت ملفات المشروع داخل مجلد فرعي في مستودع GitHub، اجعل Root directory ذلك المجلد.

## Supabase
- الإعداد الحالي موجود في `public/supabase-config.js` للمشروع `aldera-smart-new`.
- المفتاح الموجود هو Publishable key مخصص للواجهة. لا تضف Secret/service_role إلى ملفات الواجهة أو متغيرات عامة.
- حماية البيانات تعتمد على سياسات RLS وتشغيل ملفات SQL المرفقة بالترتيب الذي يحدده سجل المشروع.

## ربط خدمات Cloudflare Functions
من Cloudflare Pages > Settings > Functions:
- أضف KV namespace binding باسم `QUOTA` واربطه بمخزن KV فعلي.
ومن Settings > Variables and Secrets أضف في Production (وأيضًا Preview عند الحاجة):
- `ANTHROPIC_API_KEY` كـ Secret.
- `ACCESS_TOKENS` كـ Secret.
- `DAILY_LIMIT` كـ Variable (اختياري؛ القيمة الافتراضية في الكود مستخدمة إن لم يضف).
- `REPORT_DAILY_LIMIT` كـ Variable (اختياري).
- `ANTHROPIC_MODEL` كـ Variable (اختياري).

لا تضف `SUPABASE_URL` كمتغير Cloudflare لهذا الإصدار؛ الواجهة تقرأ إعداد Supabase من `public/supabase-config.js`.

## ملاحظة قبل الإطلاق
تأكد من تشغيل ملفات SQL في مجلد `supabase/` على مشروع Supabase، ثم اختبر تسجيل الحساب وفحص الاتصال وواجهتي `/api/scan` و`/api/report`. نجاح نشر Pages وحده لا يثبت اكتمال الربط أو عمل الوظائف.
