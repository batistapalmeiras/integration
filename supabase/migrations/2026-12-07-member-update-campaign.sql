CREATE OR REPLACE FUNCTION public.find_active_member_by_cpf(p_cpf text)
 RETURNS uuid
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_person_id uuid;
begin
  select p.id into v_person_id
    from public.member_profiles m
    join public.people p on p.id = m.person_id
   where m.cpf = nullif(regexp_replace(coalesce(p_cpf, ''), '\D', '', 'g'), '')
     and p.status = 'member'
     and p.membership_status = 'active';

  if v_person_id is null then
    raise exception 'Não encontramos esse CPF entre os membros. Confira o número ou fale com a secretaria da igreja.';
  end if;

  return v_person_id;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.check_member_update_cpf(p_cpf text)
 RETURNS TABLE(person_name text, gender text, birth_date text, marital_status text, profession text, phone text, email text, address_zip text, address_street text, address_number text, address_complement text, address_neighborhood text, address_city text, address_state text, has_photo boolean)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_person_id uuid := public.find_active_member_by_cpf(p_cpf);
begin
  return query
    select p.name,
           coalesce(m.gender, ''),
           coalesce(s.birth_date::text, ''),
           coalesce(m.marital_status, ''),
           coalesce(m.profession, ''),
           coalesce(p.phone, ''),
           coalesce(p.email, ''),
           coalesce(m.address_zip, ''),
           coalesce(m.address_street, ''),
           coalesce(m.address_number, ''),
           coalesce(m.address_complement, ''),
           coalesce(m.address_neighborhood, ''),
           coalesce(m.address_city, ''),
           coalesce(m.address_state, ''),
           m.photo_folder is not null
      from public.people p
      left join public.member_profiles m on m.person_id = p.id
      left join public.person_sensitive s on s.person_id = p.id
     where p.id = v_person_id;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text, p_photo_token text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_person_id uuid := public.find_active_member_by_cpf(p_cpf);
  v_phone     text := nullif(regexp_replace(coalesce(p_phone, ''), '\D', '', 'g'), '');
begin
  if v_phone is not null and length(v_phone) not in (10, 11) then
    raise exception 'Informe um telefone válido, com DDD, ou deixe o campo em branco.';
  end if;

  if v_phone is not null
     and exists (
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

  if nullif(btrim(p_photo_token), '') is not null then
    perform public.attach_membership_photo(v_person_id, p_photo_token);
  end if;
end;
$function$
;

revoke all on function public.find_active_member_by_cpf(p_cpf text) from public, anon, authenticated;
grant execute on function public.find_active_member_by_cpf(p_cpf text) to service_role;

revoke all on function public.check_member_update_cpf(p_cpf text) from public, anon, authenticated;
grant execute on function public.check_member_update_cpf(p_cpf text) to anon;
grant execute on function public.check_member_update_cpf(p_cpf text) to authenticated;
grant execute on function public.check_member_update_cpf(p_cpf text) to service_role;

revoke all on function public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text, p_photo_token text) from public, anon, authenticated;
grant execute on function public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text, p_photo_token text) to anon;
grant execute on function public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text, p_photo_token text) to authenticated;
grant execute on function public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text, p_photo_token text) to service_role;
