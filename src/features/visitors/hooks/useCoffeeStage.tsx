// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { useHasUpcomingCohort } from '../../../shared/queries/reference';
import {
  getCoffeeAttendanceForPerson,
  markClassInviteDeclined,
  markClassInviteNoResponse,
  markCoffeeAttended,
  markCoffeeNotAttended,
} from '../../../shared/repositories/cafeSchedule';
import { COFFEE_STAGES } from '../model/constants';
import { PersonStatus } from '../model/types';
import { VisitorActions } from './useActions';
import { VisitorProfileState } from './useProfile';

export function useCoffeeStage({ id, person, reload }: VisitorProfileState, { updateFields }: VisitorActions) {
  const { user } = useAuthCtx();
  const status = person?.status ?? '';
  const inCoffeeStage = COFFEE_STAGES.includes(status as PersonStatus);

  const coffeeQuery = useQuery(queryKeys.personCoffeeAttendance(id, status), () => getCoffeeAttendanceForPerson(id), {
    enabled: inCoffeeStage,
  });

  const coffeeAttendance = inCoffeeStage ? (coffeeQuery.data ?? null) : null;
  const hasCohort = useHasUpcomingCohort(inCoffeeStage).data ?? null;

  const markAttended = async () => {
    if (!coffeeAttendance) return;

    await markCoffeeAttended(coffeeAttendance.id, id, user?.id);
    await reload();
  };

  const markNotAttended = async () => {
    await markCoffeeNotAttended(id, user?.id);
    await reload();
  };

  const markInviteDeclined = async () => {
    await markClassInviteDeclined(id, user?.id);
    await reload();
  };

  const markInviteNoResponse = async () => {
    await markClassInviteNoResponse(id, user?.id);
    await coffeeQuery.refetch();
  };

  const markClassInviteSent = () => updateFields({ class_invite_sent_at: new Date().toISOString() });

  return {
    coffeeAttendance,
    coffeeLoading: coffeeQuery.loading,
    hasCohort,
    markAttended,
    markNotAttended,
    markInviteDeclined,
    markInviteNoResponse,
    markClassInviteSent,
  };
}
