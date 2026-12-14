// Local
import { lastLessonDate } from '../../../shared/domain/cohortSchedule';
import { todayKey } from '../../../shared/domain/dates';
import { hasRole, LEADERSHIP_ROLES } from '../../../shared/types/enums';
import { useRole } from '../../access';
import { CohortBoardState } from './useBoard';

export function usePermissions({ cohort, lessons }: CohortBoardState) {
  const canManage = hasRole(useRole(), LEADERSHIP_ROLES);

  return {
    canManage,
    canEnrollNow: canManage && !!cohort && (lastLessonDate(lessons) ?? '') >= todayKey(),
  };
}
