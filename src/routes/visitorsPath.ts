// Local
import { encodePathFilters, ListFilters, PathFilter, slugTable } from '../shared/lib/pathFilters';
import { STATUS_LABELS, VISITOR_QUEUE_STATUSES } from '../shared/types/person';
import { AppRoute } from './paths';

export type VisitorFilterKey = 'status';

export const VISITOR_FILTERS: PathFilter<VisitorFilterKey>[] = [
  { key: 'status', slugs: slugTable(STATUS_LABELS, VISITOR_QUEUE_STATUSES) },
];

export const visitorsPath = (filters: ListFilters<VisitorFilterKey>): string =>
  [AppRoute.Visitors, ...encodePathFilters(VISITOR_FILTERS, filters)].join('/');
