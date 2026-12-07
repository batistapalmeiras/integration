CREATE OR REPLACE FUNCTION public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_person_id uuid := public.find_active_member_by_cpf(p_cpf);
  v_phone     text := nullif(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), '');
begin
  if v_phone is null or length(v_phone) not in (10, 11) then
    raise exception 'Informe um telefone válido, com DDD.';
  end if;

  perform public.open_member_update(v_person_id, true);

  if exists (
       select 1 from public.people o
        where o.id <> v_person_id
          and o.status <> 'archived'
          and regexp_replace(o.phone, '\D', '', 'g') = v_phone
     ) then
    raise exception 'Esse telefone já está no cadastro de outra pessoa. Fale com a secretaria da igreja.';
  end if;

  update public.people
     set name = btrim(p_name),
         phone = v_phone,
         email = nullif(btrim(p_email), ''),
         updated_at = now()
   where id = v_person_id;

  update public.member_profiles
     set gender = nullif(p_gender, ''),
         marital_status = nullif(p_marital_status, ''),
         profession = nullif(btrim(p_profession), ''),
         address_zip = nullif(regexp_replace(p_address_zip, '\D', '', 'g'), ''),
         address_street = nullif(btrim(p_address_street), ''),
         address_number = nullif(btrim(p_address_number), ''),
         address_complement = nullif(btrim(p_address_complement), ''),
         address_neighborhood = nullif(btrim(p_address_neighborhood), ''),
         address_city = nullif(btrim(p_address_city), ''),
         address_state = nullif(upper(btrim(p_address_state)), ''),
         registration_confirmed_at = now()
   where person_id = v_person_id;

  insert into public.person_sensitive (person_id, birth_date)
  values (v_person_id, p_birth_date)
  on conflict (person_id) do update
    set birth_date = excluded.birth_date,
        updated_at = now();
end;
$function$
;
