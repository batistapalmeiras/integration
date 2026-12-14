// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { CoffeeBoard, CoffeePresence, STATUS_AFTER_PRESENCE } from '../../../shared/domain/cafeSchedule';
import { setQueryData } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import {
  markCoffeeAttended,
  markCoffeeAttendedAfterMiss,
  markCoffeeCanceled,
  markCoffeeNotAttended,
  unmarkCoffeePresence,
} from '../../../shared/repositories/cafeSchedule';
import { PresenceChoice, AttendeeRow  } from '../model/types';
import { CoffeeBoardState } from './useBoard';

export function usePresenceActions({ goToFirstPage, refresh }: CoffeeBoardState) {
  const { user } = useAuthCtx();

  const changePresence = async (attendanceId: string, personId: string, from: CoffeePresence, to: CoffeePresence) => {
    const personStatus = STATUS_AFTER_PRESENCE[from ?? 'none'];

    if (to === 'came') {
      if (from === 'missed') await markCoffeeAttendedAfterMiss(attendanceId, personId, user?.id);
      else await markCoffeeAttended(attendanceId, personId, user?.id);
    } else if (to === 'missed') {
      await markCoffeeNotAttended(personId, user?.id, attendanceId, personStatus);
    } else {
      await unmarkCoffeePresence(attendanceId, personId, personStatus, user?.id);
    }

    goToFirstPage();
    await refresh();
  };

  const setPresence = async (row: AttendeeRow, presence: PresenceChoice) => {
    if (presence === row.presence) return;
    await changePresence(row.id, row.person.id, row.presence, presence);
  };

  const undoPresence = (row: AttendeeRow, applied: PresenceChoice) =>
    changePresence(row.id, row.person.id, applied, row.presence);

  const clearPresence = (row: AttendeeRow) => changePresence(row.id, row.person.id, row.presence, null);

  const markCanceled = async (personId: string) => {
    await markCoffeeCanceled(personId, user?.id);

    setQueryData<CoffeeBoard>(queryKeys.coffeeBoard, (current) => ({
      ...(current as CoffeeBoard),
      attendance: (current as CoffeeBoard).attendance.map((row) =>
        row.person_id === personId && row.person ? { ...row, person: { ...row.person, status: 'archived' } } : row,
      ),
    }));
  };

  return { setPresence, undoPresence, clearPresence, markCanceled };
}
