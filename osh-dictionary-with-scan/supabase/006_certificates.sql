-- الدرع الذكي | شهادات اجتياز الاختبارات الموثّقة (شغّله بعد 002 و003 من SQL Editor)
-- المبدأ: الشهادة لا تُنشأ إلا على الخادم، من نتيجة محفوظة باسم صاحبها وبنسبة 70% فأكثر،
-- ولها رقم عشوائي لا يُخمَّن، وتُتحقَّق عبر verify.html (رمز QR). لا يملك العميل كتابة الجدول مباشرة.

create table if not exists public.certificates (
  serial          text primary key,
  result_id       uuid unique references public.assessment_results(id) on delete set null,
  institution_id  uuid not null references public.institutions(id) on delete cascade,
  learner_user_id uuid not null references auth.users(id) on delete cascade,
  holder_name     text not null check (length(holder_name) between 3 and 120),
  exam_title      text not null,
  score           numeric(6,2) not null,
  max_score       numeric(6,2) not null,
  pct             int not null check (pct >= 70),
  result_verified boolean not null default false,
  issued_at       timestamptz not null default now(),
  revoked_at      timestamptz,
  revoked_reason  text
);
create index if not exists idx_certs_learner on public.certificates(learner_user_id);
create index if not exists idx_certs_inst on public.certificates(institution_id);

alter table public.certificates enable row level security;
revoke all on public.certificates from anon, authenticated;
grant select on public.certificates to authenticated;

drop policy if exists certs_select on public.certificates;
create policy certs_select on public.certificates for select to authenticated
using (learner_user_id = auth.uid()
       or (institution_id = public.my_institution_id() and public.is_institution_staff()));

-- إصدار شهادة (مرة واحدة لكل نتيجة؛ إعادة الاستدعاء تعيد الشهادة نفسها)
create or replace function public.issue_certificate(p_result_id uuid, p_name text)
returns table (c_serial text, c_name text, c_title text, c_score numeric, c_max numeric,
               c_pct int, c_issued timestamptz, c_verified boolean)
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  r record;
  v_name text;
  v_pct int;
  v_serial text;
begin
  if v_uid is null then raise exception 'not_authenticated'; end if;

  select * into r from public.assessment_results
   where id = p_result_id and learner_user_id = v_uid;
  if not found then raise exception 'result_not_found'; end if;

  v_pct := round(r.score * 100 / r.max_score);
  if v_pct < 70 then raise exception 'below_pass_mark'; end if;

  if exists (select 1 from public.certificates where result_id = p_result_id) then
    return query select c.serial, c.holder_name, c.exam_title, c.score, c.max_score, c.pct, c.issued_at, c.result_verified
                   from public.certificates c where c.result_id = p_result_id;
    return;
  end if;

  if (select count(*) from public.certificates
       where learner_user_id = v_uid and issued_at > now() - interval '1 day') >= 30 then
    raise exception 'rate_limited';
  end if;

  v_name := regexp_replace(trim(coalesce(p_name, '')), '\s+', ' ', 'g');
  if v_name = '' then
    select p.full_name into v_name from public.profiles p where p.user_id = v_uid;
  end if;
  if length(coalesce(v_name, '')) < 3 then raise exception 'invalid_name'; end if;
  v_name := left(v_name, 120);

  v_serial := 'ZA-' || to_char(now(), 'YYYY') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10));

  insert into public.certificates
    (serial, result_id, institution_id, learner_user_id, holder_name, exam_title, score, max_score, pct, result_verified)
  values
    (v_serial, p_result_id, r.institution_id, v_uid, v_name, r.assessment_name, r.score, r.max_score, v_pct, r.verified);

  return query select v_serial, v_name, r.assessment_name::text, r.score, r.max_score, v_pct, now(), r.verified;
end; $$;

revoke execute on function public.issue_certificate(uuid, text) from public, anon;
grant execute on function public.issue_certificate(uuid, text) to authenticated;

-- التحقق العام (بالرقم التسلسلي فقط، بلا كشف أي بيانات أخرى)
create or replace function public.verify_certificate(p_serial text)
returns table (v_name text, v_title text, v_score numeric, v_max numeric, v_pct int,
               v_issued timestamptz, v_revoked boolean, v_reason text, v_institution text, v_verified boolean)
language sql stable security definer set search_path = '' as $$
  select c.holder_name, c.exam_title, c.score, c.max_score, c.pct, c.issued_at,
         c.revoked_at is not null, c.revoked_reason, i.name, c.result_verified
    from public.certificates c
    join public.institutions i on i.id = c.institution_id
   where c.serial = upper(trim(p_serial))
   limit 1;
$$;
revoke execute on function public.verify_certificate(text) from public;
grant execute on function public.verify_certificate(text) to anon, authenticated;

-- إلغاء شهادة (مدير المعهد فقط)
create or replace function public.revoke_certificate(p_serial text, p_reason text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare n int;
begin
  if not public.is_institution_admin() then raise exception 'not_admin'; end if;
  update public.certificates set revoked_at = now(), revoked_reason = left(coalesce(p_reason, ''), 300)
   where serial = upper(trim(p_serial)) and institution_id = public.my_institution_id() and revoked_at is null;
  get diagnostics n = row_count;
  return n > 0;
end; $$;
revoke execute on function public.revoke_certificate(text, text) from public, anon;
grant execute on function public.revoke_certificate(text, text) to authenticated;
