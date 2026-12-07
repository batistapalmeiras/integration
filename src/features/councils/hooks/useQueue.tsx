// Local
import { useQuery } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { listMembershipQueue } from '../../../repositories/membership';

export function useQueue() {
  const query = useQuery(queryKeys.membershipQueue, listMembershipQueue);
  return { rows: query.data ?? [], loading: query.loading, error: query.error };
}
