// Local
import { MEMBER_SORT_OPTIONS } from './constants';
import { MemberSort } from './types';

export const isMemberSort = (value: unknown): value is MemberSort =>
  MEMBER_SORT_OPTIONS.some((option) => option.value === value);

export function sortByName<T>(items: T[], nameOf: (item: T) => string, sort: MemberSort): T[] {
  const direction = sort === 'name_asc' ? 1 : -1;
  return [...items].sort((a, b) => direction * nameOf(a).localeCompare(nameOf(b), 'pt-BR'));
}
