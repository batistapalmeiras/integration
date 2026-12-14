// Local
import { deleteCoffeeEvent, insertCoffeeEvent, updateCoffeeEventDate } from '../../../shared/repositories/cafeSchedule';
import { runPipelineMaintenance } from '../../../shared/repositories/integrationPeople';
import { MAX_EVENTS } from '../model/constants';
import { CoffeeBoardState } from './useBoard';

export function useEventActions({ events, selectedEventId, selectDate, refresh }: CoffeeBoardState) {
  const refreshAfterEventChange = async () => {
    await runPipelineMaintenance();
    await refresh();
  };

  const createEvent = async (eventDate: string) => {
    if (events.length >= MAX_EVENTS) {
      throw new Error(`Só é possível ter ${MAX_EVENTS} cafés ao mesmo tempo — encerre um antes de criar outro.`);
    }

    await insertCoffeeEvent(eventDate);
    selectDate(eventDate);
    await refreshAfterEventChange();
  };

  const updateEvent = async (eventDate: string) => {
    if (!selectedEventId) return;
    await updateCoffeeEventDate(selectedEventId, eventDate);
    selectDate(eventDate);
    await refreshAfterEventChange();
  };

  const deleteSelectedEvent = async () => {
    if (!selectedEventId) return;
    await deleteCoffeeEvent(selectedEventId);
    selectDate(null);
    await refreshAfterEventChange();
  };

  return { createEvent, updateEvent, deleteSelectedEvent };
}
