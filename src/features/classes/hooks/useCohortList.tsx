// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { listCohortsReport } from '../../../shared/repositories/reports';

export function useCohortList() {
  const query = useQuery(queryKeys.cohortsReport, listCohortsReport);
  return { cohorts: query.data ?? [], loading: query.loading, error: query.error };
}
