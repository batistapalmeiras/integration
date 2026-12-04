alter table public.cohorts add column closed_at timestamp with time zone;
alter table public.cohorts add column closed_by uuid;
alter table public.cohorts add constraint cohorts_closed_by_fkey FOREIGN KEY (closed_by) REFERENCES people(id) ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION public.stamp_cohort_closure()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if new.status = 'closed' and old.status is distinct from 'closed' then
    new.closed_at := now();
    new.closed_by := (select p.person_id from public.profiles p where p.id = auth.uid());
  elsif new.status <> 'closed' then
    new.closed_at := null;
    new.closed_by := null;
  end if;
  return new;
end;
$function$
;

revoke execute on function public.stamp_cohort_closure() from public, anon, authenticated;

create trigger cohorts_stamp_closure before update of status on public.cohorts
  for each row execute function public.stamp_cohort_closure();
