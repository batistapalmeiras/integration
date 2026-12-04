// Local
import { invalidateQueries, useQuery } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { closeCohort as closeCohortRow } from '../../../repositories/classesRoster';
import { loadCohortRoster } from '../../../repositories/reports';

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
