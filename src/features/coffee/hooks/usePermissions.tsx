// Local
import { canMarkCoffeeAttendance } from '../../../shared/domain/cafeSchedule';
import { todayKey } from '../../../shared/domain/dates';
import { hasRole, INTEGRATION_TEAM_ROLES, LEADERSHIP_ROLES } from '../../../shared/types/enums';
import { useRole } from '../../access';
import { CoffeeEvent } from '../model/types';

export function usePermissions(event: CoffeeEvent | null) {
  const role = useRole();
  const canAddPeople = hasRole(role, LEADERSHIP_ROLES);

  return {
    canPlan: hasRole(role, INTEGRATION_TEAM_ROLES),
    canMark: !!event && canMarkCoffeeAttendance(event.event_date, todayKey()),
    canEnrollNow: canAddPeople && !!event && event.event_date >= todayKey(),
  };
}
