// Local
import { canMarkCoffeeAttendance } from '../../../domain/cafeSchedule';
import { todayKey } from '../../../domain/dates';
import { hasRole, INTEGRATION_TEAM_ROLES, LEADERSHIP_ROLES } from '../../../types/enums';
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
