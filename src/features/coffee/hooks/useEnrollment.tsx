// Local
import { EnrollableCoffeePerson } from '../../../shared/domain/cafeSchedule';
import { listEnrollableCoffeePeople, placeInCoffee } from '../../../shared/repositories/cafeSchedule';
import { CoffeeBoardState } from './useBoard';

export function useEnrollment({ selectedEventId, goToFirstPage, refresh }: CoffeeBoardState) {
  const enrollPerson = async (person: EnrollableCoffeePerson) => {
    if (!selectedEventId) return;
    await placeInCoffee(person.id, selectedEventId);
    goToFirstPage();
    await refresh();
  };

  return { enrollPerson, loadEnrollablePeople: listEnrollableCoffeePeople };
}
