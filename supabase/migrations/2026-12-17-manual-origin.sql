alter table public.people drop constraint people_origin_check;

alter table public.people add constraint people_origin_check
  check (origin = any (array['integration'::text, 'imported'::text, 'membership_signup'::text, 'manual'::text]));
