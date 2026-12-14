// Local
import { COUNTED_MEMBERSHIP_STATUSES } from '../../../shared/domain/memberRecords';
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { listMemberRows } from '../../../shared/repositories/memberRecords';

export function useMembersTotal() {
  const { data, loading } = useQuery(queryKeys.members, listMemberRows);
  const total = (data ?? []).filter((member) => COUNTED_MEMBERSHIP_STATUSES.includes(member.membership_status)).length;
  return { total, loading };
}
