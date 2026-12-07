DROP FUNCTION IF EXISTS public.check_member_update_cpf(p_cpf text);

CREATE OR REPLACE FUNCTION public.check_member_update_cpf(p_cpf text)
 RETURNS TABLE(person_name text, confirmed boolean)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_person_id uuid := public.find_active_member_by_cpf(p_cpf);
begin
  perform public.open_member_update(v_person_id, false);

  return query
    select p.name,
           m.registration_confirmed_at is not null
      from public.people p
      left join public.member_profiles m on m.person_id = p.id
     where p.id = v_person_id;
end;
$function$
;

revoke all on function public.check_member_update_cpf(p_cpf text) from public, anon, authenticated;
grant execute on function public.check_member_update_cpf(p_cpf text) to anon;
grant execute on function public.check_member_update_cpf(p_cpf text) to authenticated;
grant execute on function public.check_member_update_cpf(p_cpf text) to service_role;
