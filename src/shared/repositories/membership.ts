// Local
import { EntryType, toEntryType } from '../types/church';
import { byName } from '../domain/text';
import { supabase } from '../lib/supabase';
import { PhotoOwner, photoOwnerOf } from '../domain/memberPhotos';

export async function countMembershipPending(): Promise<number> {
  const { count, error } = await supabase
    .from('people')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'membership_pending');
  if (error) throw error;
  return count ?? 0;
}

export interface MembershipQueueRow {
  id: string;
  name: string;
  entryType: EntryType | null;
  photo: PhotoOwner | null;
}

export async function listMembershipQueue(): Promise<MembershipQueueRow[]> {
  const { data: people, error: peopleError } = await supabase
    .from('people')
    .select('id, name, entry_type, origin, member_profiles(photo_updated_at, photo_folder)')
    .eq('status', 'membership_pending');
  if (peopleError) throw peopleError;

  return (people ?? [])
    .map((person) => ({
      id: person.id,
      name: person.name,
      entryType: toEntryType(person.entry_type),
      photo: photoOwnerOf(person.id, person.member_profiles),
    }))
    .sort(byName);
}
