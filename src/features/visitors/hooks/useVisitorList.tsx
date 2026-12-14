// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { pickFrom, useListParams } from '../../../shared/lib/useListParams';
import { matchesNameOrPhone } from '../../../shared/domain/search';
import { VISITOR_FILTERS } from '../../../routes/visitorsPath';
import { visitorFilters } from '../preferences';
import { Person } from '../model/types';
import { listVisitors } from '../../../shared/repositories/people';
import { VISITOR_QUEUE_STATUSES } from '../../../shared/types/person';
import { AppRoute } from '../../../routes/paths';

export function useVisitorList() {
  const query = useQuery(queryKeys.visitors, listVisitors);
  const rows = query.data ?? [];
  const list = useListParams({ basePath: AppRoute.Visitors, filters: VISITOR_FILTERS, stored: visitorFilters });
  const statusFilter = pickFrom(list.filter('status'), VISITOR_QUEUE_STATUSES);

  const matchesSearch = (person: Person) => matchesNameOrPhone(person, list.debouncedSearch);

  const queue = rows.filter(
    (person) =>
      VISITOR_QUEUE_STATUSES.includes(person.status) &&
      matchesSearch(person) &&
      (statusFilter.length === 0 || statusFilter.includes(person.status)),
  );

  const archivedCount = rows.filter((person) => person.status === 'archived' && matchesSearch(person)).length;
  const { items, page, totalPages } = list.paginate(queue);

  return {
    rows: items,
    totalCount: queue.length,
    loading: query.loading,
    error: query.error,
    page,
    totalPages,
    setPage: list.setPage,
    search: list.search,
    setSearch: list.setSearch,
    archivedCount,
    statusFilter,
    setStatusFilter: (value: Person['status'][]) => list.setFilter('status', value),
    hasFilter: !!list.search.trim() || statusFilter.length > 0,
  };
}
