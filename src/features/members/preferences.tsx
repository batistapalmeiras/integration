// Local
import { ListFilters } from '../../shared/lib/pathFilters';
import { storedValue } from '../../shared/lib/storage';
import { MembersFilterKey } from '../../routes/membersPath';

export const membersFilters = storedValue<ListFilters<MembersFilterKey>>('members-list-filters-v2');

export const memberSortStore = storedValue<string>('members-sort');
