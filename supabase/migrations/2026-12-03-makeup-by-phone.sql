CREATE OR REPLACE FUNCTION public.makeup_context(p_phone text)
 RETURNS TABLE(enrollment_id uuid, lesson_id uuid, lesson_number integer, person_name text, cohort_name text, missing boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_person_id     uuid := public.find_membership_interest_person(p_phone);
  v_enrollment_id uuid;
  v_cohort_id     uuid;
  v_last_lesson   date;
begin
  select e.id, e.cohort_id into v_enrollment_id, v_cohort_id
    from public.enrollments e
    where e.person_id = v_person_id
    order by e.created_at desc
    limit 1;

  select max(l.date) into v_last_lesson from public.lessons l where l.cohort_id = v_cohort_id;

  if v_last_lesson >= (now() at time zone 'America/Sao_Paulo')::date
     and exists (
       select 1
         from public.lessons l
         left join public.lesson_attendance la on la.lesson_id = l.id and la.enrollment_id = v_enrollment_id
         where l.cohort_id = v_cohort_id and not coalesce(la.attended, false)
     ) then
    raise exception 'A reposição fica disponível depois da última aula da turma (%).', to_char(v_last_lesson, 'DD/MM/YYYY');
  end if;

  return query
    select v_enrollment_id, l.id, l.number, p.name, c.name, not coalesce(la.attended, false)
      from public.lessons l
      join public.cohorts c on c.id = l.cohort_id
      join public.people p on p.id = v_person_id
      left join public.lesson_attendance la on la.lesson_id = l.id and la.enrollment_id = v_enrollment_id
      where l.cohort_id = v_cohort_id
      order by l.number;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.check_makeup_phone(p_phone text)
 RETURNS TABLE(person_name text, cohort_name text, lesson_numbers integer[])
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.person_name,
         m.cohort_name,
         coalesce(array_agg(m.lesson_number order by m.lesson_number) filter (where m.missing), '{}')
    from public.makeup_context(p_phone) m
    group by m.person_name, m.cohort_name;
$function$
;

CREATE OR REPLACE FUNCTION public.confirm_makeup_lesson(p_phone text, p_lesson_number integer, p_notes text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_enrollment_id uuid;
  v_lesson_id     uuid;
  v_attendance_id uuid;
begin
  select m.enrollment_id, m.lesson_id into v_enrollment_id, v_lesson_id
    from public.makeup_context(p_phone) m
    where m.lesson_number = p_lesson_number and m.missing;

  if v_lesson_id is null then
    raise exception 'Essa aula não está pendente de reposição.';
  end if;

  insert into public.lesson_attendance (enrollment_id, lesson_id, attended)
    values (v_enrollment_id, v_lesson_id, true)
    on conflict (enrollment_id, lesson_id) do update set attended = true
    returning id into v_attendance_id;

  insert into public.lesson_makeups (lesson_attendance_id, notes)
    values (v_attendance_id, nullif(btrim(p_notes), ''))
    on conflict (lesson_attendance_id) do update set notes = excluded.notes;
end;
$function$
;

revoke all on function public.makeup_context(p_phone text) from public, anon, authenticated;
grant execute on function public.makeup_context(p_phone text) to service_role;

revoke all on function public.check_makeup_phone(p_phone text) from public, anon, authenticated;
grant execute on function public.check_makeup_phone(p_phone text) to anon;
grant execute on function public.check_makeup_phone(p_phone text) to authenticated;
grant execute on function public.check_makeup_phone(p_phone text) to service_role;

revoke all on function public.confirm_makeup_lesson(p_phone text, p_lesson_number integer, p_notes text) from public, anon, authenticated;
grant execute on function public.confirm_makeup_lesson(p_phone text, p_lesson_number integer, p_notes text) to anon;
grant execute on function public.confirm_makeup_lesson(p_phone text, p_lesson_number integer, p_notes text) to authenticated;
grant execute on function public.confirm_makeup_lesson(p_phone text, p_lesson_number integer, p_notes text) to service_role;
