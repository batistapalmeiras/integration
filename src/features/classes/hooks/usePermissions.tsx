// Local
import { lastLessonDate } from '../../../domain/cohortSchedule';
import { todayKey } from '../../../domain/dates';
import { hasRole, LEADERSHIP_ROLES } from '../../../types/enums';
import { useRole } from '../../access';
import { CohortBoardState } from './useBoard';

export function usePermissions({ cohort, lessons }: CohortBoardState) {
  const canManage = hasRole(useRole(), LEADERSHIP_ROLES);

  return {
    canManage,
    canEnrollNow: canManage && !!cohort && (lastLessonDate(lessons) ?? '') >= todayKey(),
  };
}
