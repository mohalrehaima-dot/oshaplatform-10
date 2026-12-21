import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { makeDb, addUser, as, asAnon, tryAs } from "./helpers/pg-harness.mjs";

async function setup() {
  const db = await makeDb();
  await db.exec(readFileSync(join(import.meta.dirname, "..", "supabase", "006_certificates.sql"), "utf8"));
  await db.exec("grant select on public.certificates to authenticated; grant execute on all functions in schema public to authenticated; grant execute on function public.verify_certificate(text) to anon;");
  const admin = await addUser(db, "Admin Owner"), s1 = await addUser(db, "Student One"), s2 = await addUser(db, "Student Two");
  const inst = (await as(db, admin, "select * from public.create_institution('Zarqaa')")).rows[0].new_institution_id;
  const code = (await as(db, admin, "select public.get_join_code() c")).rows[0].c;
  for (const u of [s1, s2]) await as(db, u, "select public.join_institution($1)", [code]);
  const res = async (u, name, sc, mx) => (await db.query(
    "insert into public.assessment_results(institution_id,learner_user_id,assessment_name,score,max_score) values ($1,$2,$3,$4,$5) returning id", [inst, u, name, sc, mx])).rows[0].id;
  return { db, admin, s1, s2, inst, res };
}

test("إصدار شهادة ناجحة والتحقق العام منها", async () => {
  const { db, s1, res } = await setup();
  const r = await res(s1, "اختبار شامل", 13, 15);
  const c = (await as(db, s1, "select * from public.issue_certificate($1,$2)", [r, "  أحمد   علي  "])).rows[0];
  assert.match(c.c_serial, /^ZA-\d{4}-[A-Z0-9]{10}$/);
  assert.equal(c.c_name, "أحمد علي"); assert.equal(c.c_pct, 87);
  const v = (await asAnon(db, "select * from public.verify_certificate($1)", [c.c_serial.toLowerCase()])).rows[0];
  assert.equal(v.v_name, "أحمد علي"); assert.equal(v.v_revoked, false); assert.equal(v.v_institution, "Zarqaa");
  assert.equal((await asAnon(db, "select * from public.verify_certificate('ZA-2026-0000000000')")).rows.length, 0);
});
test("إعادة الإصدار لنفس النتيجة تعيد الشهادة نفسها", async () => {
  const { db, s1, res } = await setup();
  const r = await res(s1, "x", 10, 10);
  const a = (await as(db, s1, "select * from public.issue_certificate($1,'سالم محمد')", [r])).rows[0];
  const b = (await as(db, s1, "select * from public.issue_certificate($1,'اسم آخر')", [r])).rows[0];
  assert.equal(a.c_serial, b.c_serial); assert.equal(b.c_name, "سالم محمد");
});
test("رفض: أقل من 70%، نتيجة غيره، بلا دخول، اسم قصير", async () => {
  const { db, s1, s2, res } = await setup();
  const low = await res(s1, "x", 6, 10), ok = await res(s1, "y", 9, 10);
  assert.match((await tryAs(db, s1, "select * from public.issue_certificate($1,'سالم محمد')", [low])).err, /below_pass_mark/);
  assert.match((await tryAs(db, s2, "select * from public.issue_certificate($1,'سالم محمد')", [ok])).err, /result_not_found/);
  assert.match((await tryAs(db, s1, "select * from public.issue_certificate($1,'ab')", [ok])).err, /invalid_name/);
  assert.match((await tryAs(db, null, "select * from public.issue_certificate($1,'سالم محمد')", [ok])).err, /not_authenticated/);
});
test("لا كتابة مباشرة في الجدول ولا تعديل من العميل", async () => {
  const { db, s1, res } = await setup();
  const r = await res(s1, "y", 9, 10);
  const c = (await as(db, s1, "select * from public.issue_certificate($1,'سالم محمد')", [r])).rows[0];
  assert.equal((await tryAs(db, s1, "insert into public.certificates(serial,institution_id,learner_user_id,holder_name,exam_title,score,max_score,pct) select 'ZA-FAKE',institution_id,learner_user_id,'مزوّر','x',10,10,100 from public.certificates")).ok, false);
  assert.equal((await tryAs(db, s1, "update public.certificates set holder_name='مزوّر' where serial=$1", [c.c_serial])).ok, false);
  assert.equal((await tryAs(db, s1, "delete from public.certificates where serial=$1", [c.c_serial])).ok, false);
});
test("الإلغاء: مدير المعهد فقط ويظهر في التحقق", async () => {
  const { db, admin, s1, res } = await setup();
  const r = await res(s1, "y", 9, 10);
  const c = (await as(db, s1, "select * from public.issue_certificate($1,'سالم محمد')", [r])).rows[0];
  assert.match((await tryAs(db, s1, "select public.revoke_certificate($1,'x')", [c.c_serial])).err, /not_admin/);
  assert.equal((await as(db, admin, "select public.revoke_certificate($1,'مخالفة')", [c.c_serial])).rows[0].revoke_certificate, true);
  const v = (await asAnon(db, "select * from public.verify_certificate($1)", [c.c_serial])).rows[0];
  assert.equal(v.v_revoked, true); assert.equal(v.v_reason, "مخالفة");
});
