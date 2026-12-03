// Local
import { CohortProgress, cohortsProgress } from '../../../domain/classesRoster';
import { fetchCohortBoard } from '../../../repositories/classesRoster';
import { todayKey } from '../../../domain/dates';
import { MakeupNote } from '../../../domain/lessonMakeups';
import { listRecentMakeupNotes } from '../../../repositories/lessonMakeups';
import { queryKeys } from '../../../lib/queryKeys';
import { useOverview } from './useOverview';

const MAKEUP_NOTES_LIMIT = 3;

interface Overview {
  cohorts: CohortProgress[];
  makeupNotes: MakeupNote[];
}

async function loadOverview(): Promise<Overview> {
  const [board, makeupNotes] = await Promise.all([fetchCohortBoard(), listRecentMakeupNotes(MAKEUP_NOTES_LIMIT)]);
  return { cohorts: cohortsProgress(board, todayKey()), makeupNotes };
}

export const useTeacherDashboard = () => useOverview(queryKeys.teacherDashboard, loadOverview);
