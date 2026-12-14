// Local
import { ListFilters } from '../../shared/lib/pathFilters';
import { storedValue } from '../../shared/lib/storage';
import { VisitorFilterKey } from '../../routes/visitorsPath';

export const visitorFilters = storedValue<ListFilters<VisitorFilterKey>>('visitors-list-filters');

export const archivedSortStore = storedValue<string>('archived-visitors-sort');
