// React
import { useMemo } from 'react';
// Local
import { coffeeHistory } from '../../../shared/domain/cafeSchedule';
import { fetchCoffeeHistoryBoard } from '../../../shared/repositories/cafeSchedule';
import { todayKey } from '../../../shared/domain/dates';
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';

export function useHistory() {
  const query = useQuery(queryKeys.coffeeHistory, fetchCoffeeHistoryBoard);
  const events = useMemo(() => (query.data ? coffeeHistory(query.data, todayKey()) : []), [query.data]);
  return { events, loading: query.loading, error: query.error };
}
