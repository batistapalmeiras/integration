// Local
import { COUNTED_MEMBERSHIP_STATUSES } from '../../../domain/memberRecords';
import { useQuery } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { listMemberRows } from '../../../repositories/memberRecords';

export function useMembersTotal() {
  const { data, loading } = useQuery(queryKeys.members, listMemberRows);
  const total = (data ?? []).filter((member) => COUNTED_MEMBERSHIP_STATUSES.includes(member.membership_status)).length;
  return { total, loading };
}
