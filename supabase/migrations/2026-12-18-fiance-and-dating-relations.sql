alter table public.family_links drop constraint family_links_relation_check;

alter table public.family_links add constraint family_links_relation_check CHECK ((relation = ANY (ARRAY['spouse'::text, 'fiance'::text, 'dating'::text, 'child'::text, 'grandfather'::text, 'grandmother'::text, 'father'::text, 'mother'::text, 'sibling'::text, 'grandchild'::text, 'parent_in_law'::text, 'son_in_law'::text, 'daughter_in_law'::text, 'sibling_in_law'::text, 'uncle'::text, 'nephew'::text, 'cousin'::text, 'friend'::text])));

CREATE OR REPLACE FUNCTION public.family_inverse(p_relation text, p_gender text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
AS $function$
  select case
    when p_relation = 'spouse' then 'spouse'
    when p_relation = 'fiance' then 'fiance'
    when p_relation = 'dating' then 'dating'
    when p_relation = 'child' then case p_gender when 'male' then 'father' when 'female' then 'mother' end
    when p_relation in ('father', 'mother') then 'child'
    when p_relation in ('grandfather', 'grandmother') then 'grandchild'
    when p_relation = 'grandchild' then case p_gender when 'male' then 'grandfather' when 'female' then 'grandmother' end
    when p_relation = 'sibling' then 'sibling'
    when p_relation = 'parent_in_law' then case p_gender when 'male' then 'son_in_law' when 'female' then 'daughter_in_law' end
    when p_relation in ('son_in_law', 'daughter_in_law') then 'parent_in_law'
    when p_relation = 'sibling_in_law' then 'sibling_in_law'
    when p_relation = 'uncle' then 'nephew'
    when p_relation = 'nephew' then 'uncle'
    when p_relation = 'cousin' then 'cousin'
    when p_relation = 'friend' then 'friend'
  end;
$function$;
