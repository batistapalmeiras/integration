// React
import { useMemo } from 'react';
// Local
import { countQueuedFrom, currentCoffeeAttendance, selectOpenCoffeeEvents } from '../../../shared/domain/cafeSchedule';
import { todayKey } from '../../../shared/domain/dates';
import { datePathFilter } from '../../../shared/lib/pathFilters';
import { fetchQuery, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { useListParams } from '../../../shared/lib/useListParams';
import { fetchCoffeeBoard } from '../../../shared/repositories/cafeSchedule';
import { AppRoute } from '../../../routes/paths';
import { buildAttendees } from '../model/buildAttendees';
import { MAX_EVENTS } from '../model/constants';
import { CoffeeEvent } from '../model/types';

const FILTERS = [datePathFilter('cafe')];

export function useBoard() {
  const list = useListParams({ basePath: AppRoute.Coffee, filters: FILTERS });
  const selectedDate = list.filter('cafe')[0] ?? null;
  const boardQuery = useQuery(queryKeys.coffeeBoard, fetchCoffeeBoard);
  const board = boardQuery.data;

  const events = useMemo(() => {
    if (!board) return [];
    const current = currentCoffeeAttendance(board.attendance);
    return selectOpenCoffeeEvents(board.events as CoffeeEvent[], countQueuedFrom(current), todayKey());
  }, [board]);

  const event = events.find((e) => e.event_date === selectedDate) ?? events.at(-1) ?? null;

  const allAttendees = useMemo(
    () => (board && event ? buildAttendees(board, event, events) : []),
    [board, event, events],
  );

  const selectDate = (eventDate: string | null) => list.setFilter('cafe', eventDate ? [eventDate] : []);

  const { items: attendees, page, totalPages } = list.paginate(allAttendees);

  return {
    events,
    canCreateEvent: events.length < MAX_EVENTS,
    event,
    selectedEventId: event?.id ?? null,
    selectDate,
    selectEvent: (eventId: string) => selectDate(events.find((e) => e.id === eventId)?.event_date ?? null),
    attendees,
    totalCount: allAttendees.length,
    loading: boardQuery.loading,
    error: boardQuery.error,
    page,
    totalPages,
    setPage: list.setPage,
    goToFirstPage: () => list.setPage(1),
    refresh: () => fetchQuery(queryKeys.coffeeBoard, fetchCoffeeBoard),
  };
}

export type CoffeeBoardState = ReturnType<typeof useBoard>;
