// Local
import { CoffeeBoard, CoffeeBoardAttendance, coffeePresence, currentCoffeeAttendance, isListedInCoffee, isReturningToSignup, latestCoffeeDateByPerson, upcomingCoffeeEvent } from '../../../shared/domain/cafeSchedule';
import { comparePeopleByPipeline, toPersonStatus } from '../../../shared/types/person';
import { todayKey } from '../../../shared/domain/dates';
import { AttendeeRow, AttendeeState, CoffeeEvent } from './types';

function toAttendee(row: CoffeeBoardAttendance, state: AttendeeState): AttendeeRow[] {
  if (!row.person) return [];
  const { id, person_id, attended } = row;
  return [{ id, person_id, attended, ...state, person: { ...row.person, status: toPersonStatus(row.person.status) } }];
}

export function buildAttendees(board: CoffeeBoard, selected: CoffeeEvent, open: CoffeeEvent[]): AttendeeRow[] {
  const current = currentCoffeeAttendance(board.attendance);
  const latest = latestCoffeeDateByPerson(board.attendance);
  const isUpcoming = selected.id === upcomingCoffeeEvent(open, todayKey())?.id;

  const seated = current
    .filter((a) => a.coffee_event_id === selected.id && !isReturningToSignup(a.person))
    .filter((a) => isListedInCoffee(a.person, selected.event_date, todayKey()))
    .flatMap((a) => {
      const { presence, editable } = coffeePresence(a, latest.get(a.person_id));
      return toAttendee(a, {
        coffee_event_id: a.coffee_event_id,
        presence,
        presenceEditable: editable,
        returning: false,
      });
    });

  const returning = isUpcoming
    ? current
        .filter((a) => isReturningToSignup(a.person))
        .flatMap((a) =>
          toAttendee(a, { coffee_event_id: selected.id, presence: null, presenceEditable: false, returning: true }),
        )
    : [];

  return [...seated, ...returning].sort((a, b) => comparePeopleByPipeline(a.person, b.person));
}
