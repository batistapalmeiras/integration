// Local
import { MemberGrouping } from '../../../domain/couples';
import { MEMBER_RECORD_SECTIONS } from '../../memberRecord';
import { MemberFilters, MemberSort } from './types';

export const NO_MEMBER_FILTERS: MemberFilters = {
  status: [],
  entryType: [],
  gender: [],
  maritalStatus: [],
  ageGroup: [],
  flag: [],
  missing: [],
  registration: [],
  neighborhood: [],
};

export const DEFAULT_MEMBER_FILTERS: MemberFilters = {
  ...NO_MEMBER_FILTERS,
  status: ['active'],
  registration: ['pending'],
};

export const FILTERS_BY_GROUPING: Record<MemberGrouping, (keyof MemberFilters)[]> = {
  individual: [
    'status',
    'flag',
    'missing',
    'entryType',
    'gender',
    'maritalStatus',
    'ageGroup',
    'registration',
    'neighborhood',
  ],
  couple: ['status', 'flag'],
};

export const MEMBER_SORT_OPTIONS: { value: MemberSort; label: string }[] = [
  { value: 'name_asc', label: 'Nome (A–Z)' },
  { value: 'name_desc', label: 'Nome (Z–A)' },
];

export const CHURCH_RECORD_SECTION = MEMBER_RECORD_SECTIONS.find((section) => section.id === 'church');
