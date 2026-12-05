// Local
import { useQuery } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { listCohortsReport } from '../../../repositories/reports';

export function useCohortList() {
  const query = useQuery(queryKeys.cohortsReport, listCohortsReport);
  return { cohorts: query.data ?? [], loading: query.loading, error: query.error };
}
