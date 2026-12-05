// Local
import { ARCHIVED_SORT_OPTIONS } from './constants';
import { ArchivedSort, Person } from './types';

export const isArchivedSort = (value: unknown): value is ArchivedSort =>
  ARCHIVED_SORT_OPTIONS.some((option) => option.value === value);

export function sortArchived(people: Person[], dates: Record<string, string>, sort: ArchivedSort): Person[] {
  if (sort === 'name') return people;
  const direction = sort === 'archived_desc' ? -1 : 1;
  return [...people].sort(
    (a, b) => direction * (dates[a.id] ?? '').localeCompare(dates[b.id] ?? '') || a.name.localeCompare(b.name, 'pt-BR'),
  );
}
