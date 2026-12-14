// Libs
import { MultiSelectOption } from 'bp-kit';
// Local
import { SmallGroupOption } from '../../../shared/domain/publicMembership';
import { SMALL_GROUP_MINISTRIES, SMALL_GROUP_MINISTRY_OPTION } from './constants';

export function smallGroupLabel(group: SmallGroupOption): string {
  return group.leaders?.length ? `${group.name} — ${group.leaders.join(', ')}` : group.name;
}

export function ministryOptions(names: string[]): MultiSelectOption[] {
  const others = names.filter((name) => !SMALL_GROUP_MINISTRIES.includes(name));
  const sorted = others.sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const merged = others.length < names.length ? [SMALL_GROUP_MINISTRY_OPTION, ...sorted] : sorted;
  return merged.map((name) => ({ value: name, label: name }));
}
