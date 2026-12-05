// Local
import { COUNTED_MEMBERSHIP_STATUSES } from '../domain/memberRecords';
import { MemberAddress } from '../domain/neighborhoods';
import { supabase } from '../lib/supabase';

export async function listMemberAddresses(): Promise<MemberAddress[]> {
  const { data, error } = await supabase
    .from('people')
    .select('member_profiles(address_city, address_neighborhood)')
    .eq('status', 'member')
    .in('membership_status', COUNTED_MEMBERSHIP_STATUSES);
  if (error) throw error;
  return (data ?? []).map(({ member_profiles: profile }) => ({
    city: profile?.address_city ?? null,
    neighborhood: profile?.address_neighborhood ?? null,
  }));
}
