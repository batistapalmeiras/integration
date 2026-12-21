DROP FUNCTION IF EXISTS public.submit_member_update(p_cpf text, p_name text, p_gender text, p_birth_date date, p_marital_status text, p_profession text, p_phone text, p_email text, p_address_zip text, p_address_street text, p_address_number text, p_address_complement text, p_address_neighborhood text, p_address_city text, p_address_state text);
DROP FUNCTION IF EXISTS public.submit_member_profession(p_cpf text, p_profession text);
DROP FUNCTION IF EXISTS public.check_member_update_cpf(p_cpf text);
DROP FUNCTION IF EXISTS public.open_member_update(p_person_id uuid, p_claim boolean);
DROP FUNCTION IF EXISTS public.find_active_member_by_cpf(p_cpf text);

ALTER TABLE public.member_profiles
  DROP COLUMN IF EXISTS registration_confirmed_at,
  DROP COLUMN IF EXISTS member_update_at;
