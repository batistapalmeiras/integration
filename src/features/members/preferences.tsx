// Local
import { ListFilters } from '../../lib/pathFilters';
import { storedValue } from '../../lib/storage';
import { MembersFilterKey } from '../../routes/membersPath';

export const membersFilters = storedValue<ListFilters<MembersFilterKey>>('members-list-filters-v2');

export const memberSortStore = storedValue<string>('members-sort');
