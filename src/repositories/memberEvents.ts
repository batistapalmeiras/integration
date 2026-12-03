// Local
import { asDetail } from '../lib/detail';
import { supabase } from '../lib/supabase';
import { MemberEvent } from '../types/events';

const text = (value: unknown): string | null => (typeof value === 'string' ? value : null);

export async function listMemberEvents(personId: string): Promise<MemberEvent[]> {
  const { data, error } = await supabase.rpc('list_member_events', { p_person_id: personId });
  if (error) throw error;

  return (data ?? []).map((row) => {
    const detail = asDetail(row.detail);
    return {
      event: row.event,
      at: row.created_at,
      authorName: row.author_name,
      name: text(detail.name),
      role: text(detail.role),
      relation: text(detail.relation),
      gender: text(detail.gender),
      from: text(detail.from),
      to: text(detail.to),
      flag: text(detail.flag),
      fields: Array.isArray(detail.fields) ? detail.fields.flatMap((field) => (typeof field === 'string' ? [field] : [])) : [],
    };
  });
}
