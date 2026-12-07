CREATE OR REPLACE FUNCTION public.open_member_update(p_person_id uuid, p_claim boolean)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_open boolean;
begin
  if p_claim then
    update public.member_profiles
       set member_update_at = now()
     where person_id = p_person_id
       and member_update_at is null;

    v_open := found;
  else
    v_open := not exists (
      select 1 from public.member_profiles
       where person_id = p_person_id
         and member_update_at is not null
    );
  end if;

  if not v_open then
    raise exception 'Você já atualizou o seu cadastro. Obrigado!' using hint = 'member_update_done';
  end if;
end;
$function$
;
