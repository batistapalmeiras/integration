// Local
import { AGE_GROUP_NAMES } from '../shared/domain/ageGroups';
import { GROUPING_PATH_LABELS } from '../shared/domain/couples';
import { MEMBER_FLAG_LABELS } from '../shared/domain/memberFlags';
import { MISSING_COMMUNITY_LABELS } from '../shared/domain/missingCommunity';
import { REGISTRATION_FILTER_LABELS } from '../shared/domain/registrationCampaign';
import { GENDER_LABELS, MARITAL_STATUS_LABELS, MEMBERSHIP_STATUS_LABELS } from '../shared/domain/memberRecords';
import { encodePathFilters, ListFilters, PathFilter, slugTable } from '../shared/lib/pathFilters';
import { ENTRY_TYPE_LABELS } from '../shared/types/church';
import { AppRoute } from './paths';

export type MembersFilterKey =
  | 'grouping'
  | 'status'
  | 'entryType'
  | 'gender'
  | 'maritalStatus'
  | 'ageGroup'
  | 'flag'
  | 'missing'
  | 'registration'
  | 'neighborhood';

const NEIGHBORHOOD_PREFIX = 'bairro-';

export const MEMBERS_FILTERS: PathFilter<MembersFilterKey>[] = [
  { key: 'grouping', slugs: slugTable(GROUPING_PATH_LABELS) },
  { key: 'status', slugs: slugTable(MEMBERSHIP_STATUS_LABELS) },
  { key: 'entryType', slugs: slugTable(ENTRY_TYPE_LABELS) },
  { key: 'gender', slugs: slugTable(GENDER_LABELS) },
  { key: 'maritalStatus', slugs: slugTable(MARITAL_STATUS_LABELS) },
  { key: 'ageGroup', slugs: slugTable(AGE_GROUP_NAMES) },
  { key: 'flag', slugs: slugTable(MEMBER_FLAG_LABELS) },
  { key: 'missing', slugs: slugTable(MISSING_COMMUNITY_LABELS) },
  { key: 'registration', slugs: slugTable(REGISTRATION_FILTER_LABELS) },
  {
    key: 'neighborhood',
    toSlug: (key) => `${NEIGHBORHOOD_PREFIX}${key}`,
    fromSlug: (segment) => (segment.startsWith(NEIGHBORHOOD_PREFIX) ? segment.slice(NEIGHBORHOOD_PREFIX.length) : null),
  },
];

export const membersPath = (filters: ListFilters<MembersFilterKey>): string =>
  [AppRoute.Members, ...encodePathFilters(MEMBERS_FILTERS, filters)].join('/');

