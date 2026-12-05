// Local
import { ListFilters } from '../../lib/pathFilters';
import { storedValue } from '../../lib/storage';
import { VisitorFilterKey } from '../../routes/visitorsPath';

export const visitorFilters = storedValue<ListFilters<VisitorFilterKey>>('visitors-list-filters');

export const archivedSortStore = storedValue<string>('archived-visitors-sort');
