// React
import { useMemo, useState } from 'react';
// Local
import { byFirstLesson } from '../../../shared/domain/cohortSchedule';
import { fetchQuery, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { fetchCohortBoard } from '../../../shared/repositories/classesRoster';
import { buildEnrollments } from '../model/buildEnrollments';
import { MAX_COHORTS } from '../model/constants';
import { Cohort, Lesson } from '../model/types';

export function useBoard() {
  const boardQuery = useQuery(queryKeys.cohortBoard, fetchCohortBoard);
  const board = boardQuery.data;
  const [selectedCohortIdState, setSelectedCohortId] = useState<string | null>(null);

  const cohorts = useMemo(() => (board ? [...board.cohorts].sort(byFirstLesson) : []), [board]);
  const selected = cohorts.find((c) => c.cohort.id === selectedCohortIdState) ?? cohorts.at(-1) ?? null;
  const selectedCohortId = selected?.cohort.id ?? null;

  const enrollments = useMemo(
    () => (board && selectedCohortId ? buildEnrollments(board, selectedCohortId) : []),
    [board, selectedCohortId],
  );

  return {
    data: board,
    cohorts: cohorts.map((c) => c.cohort as Cohort),
    canCreateCohort: cohorts.length < MAX_COHORTS,
    cohort: (selected?.cohort as Cohort | undefined) ?? null,
    lessons: (selected?.lessons as Lesson[] | undefined) ?? [],
    selectedCohortId,
    selectCohort: setSelectedCohortId,
    enrollments,
    totalCount: enrollments.length,
    loading: boardQuery.loading,
    error: boardQuery.error,
    refresh: () => fetchQuery(queryKeys.cohortBoard, fetchCohortBoard),
  };
}

export type CohortBoardState = ReturnType<typeof useBoard>;
