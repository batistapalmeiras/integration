// Local
import { invalidateQueries, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { closeCohort as closeCohortRow } from '../../../shared/repositories/classesRoster';
import { loadCohortRoster } from '../../../shared/repositories/reports';

export function useCohortRoster(cohortId: string) {
  const query = useQuery(queryKeys.cohortRoster(cohortId), () => loadCohortRoster(cohortId), { enabled: !!cohortId });
  const cohort = query.data?.cohort ?? null;

  const closeCohort = async () => {
    if (!cohort) return;
    await closeCohortRow(cohort.id);
    await invalidateQueries(queryKeys.cohortRoster(cohortId));
  };

  return {
    cohort,
    closure: query.data?.closure ?? null,
    roster: query.data?.roster ?? [],
    loading: query.loading,
    error: query.error,
    closeCohort,
  };
}
