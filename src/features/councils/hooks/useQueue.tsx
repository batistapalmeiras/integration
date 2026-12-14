// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { listMembershipQueue } from '../../../shared/repositories/membership';

export function useQueue() {
  const query = useQuery(queryKeys.membershipQueue, listMembershipQueue);
  return { rows: query.data ?? [], loading: query.loading, error: query.error };
}
