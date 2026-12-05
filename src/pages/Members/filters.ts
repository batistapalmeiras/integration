// Local
import { AgeGroup, ageGroupOf, ageOn } from '../../domain/ageGroups';
import { ConsolidationState } from '../../domain/consolidation';
import { Couple, MemberGrouping } from '../../domain/couples';
import { MemberFlag } from '../../domain/memberFlags';
import { RegistrationFilter } from '../../domain/registrationCampaign';
import { isMissingCommunity, MissingCommunity } from '../../domain/missingCommunity';
import { Gender, MaritalStatus, MembershipStatus } from '../../domain/memberRecords';
import { matchesNameOrPhone } from '../../domain/search';
import { sameItems } from '../../lib/sameItems';
import { MemberRow } from '../../repositories/memberRecords';
import { EntryType } from '../../types/church';

export interface MemberFilters {
  status: MembershipStatus[];
  entryType: EntryType[];
  gender: Gender[];
  maritalStatus: MaritalStatus[];
  ageGroup: AgeGroup[];
  flag: MemberFlag[];
  consolidation: ConsolidationState[];
  missing: MissingCommunity[];
  registration: RegistrationFilter[];
  neighborhood: string[];
}

export const NO_MEMBER_FILTERS: MemberFilters = {
  status: [],
  entryType: [],
  gender: [],
  maritalStatus: [],
  ageGroup: [],
  flag: [],
  consolidation: [],
  missing: [],
  registration: [],
  neighborhood: [],
};

export const DEFAULT_MEMBER_FILTERS: MemberFilters = {
  ...NO_MEMBER_FILTERS,
  status: ['active'],
  registration: ['pending'],
};

const FILTERS_BY_GROUPING: Record<MemberGrouping, (keyof MemberFilters)[]> = {
  individual: [
    'status',
    'flag',
    'consolidation',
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

export const filtersFor = (grouping: MemberGrouping, filters: MemberFilters): MemberFilters =>
  FILTERS_BY_GROUPING[grouping].reduce<MemberFilters>(
    (kept, key) => ({ ...kept, [key]: filters[key] }),
    NO_MEMBER_FILTERS,
  );

export const isDefaultMemberFilters = (filters: MemberFilters): boolean =>
  (Object.keys(DEFAULT_MEMBER_FILTERS) as (keyof MemberFilters)[]).every((key) =>
    sameItems(filters[key], DEFAULT_MEMBER_FILTERS[key]),
  );

export const activeFilterCountOf = (filters: MemberFilters): number =>
  Object.values(filters).filter((values) => values.length > 0).length;

const allows = <T>(chosen: T[], value: T | null) => chosen.length === 0 || (value !== null && chosen.includes(value));

export function matchesMember(member: MemberRow, filters: MemberFilters, search: string, today: string): boolean {
  return (
    matchesNameOrPhone(member, search) &&
    allows(filters.status, member.membership_status) &&
    allows(filters.entryType, member.entry_type) &&
    allows(filters.gender, member.gender) &&
    allows(filters.maritalStatus, member.maritalStatus) &&
    allows(filters.ageGroup, member.birthDate ? ageGroupOf(ageOn(member.birthDate, today)) : null) &&
    allows(filters.consolidation, member.consolidation) &&
    allows(filters.registration, member.registrationConfirmed ? 'confirmed' : 'pending') &&
    allows(filters.neighborhood, member.neighborhood?.key ?? null) &&
    (filters.flag.length === 0 || member.flags.some((flag) => filters.flag.includes(flag))) &&
    (filters.missing.length === 0 || filters.missing.every((missing) => isMissingCommunity(member, missing)))
  );
}

export function matchesCouple(couple: Couple<MemberRow>, filters: MemberFilters, search: string): boolean {
  return (
    couple.some((member) => matchesNameOrPhone(member, search)) &&
    couple.every((member) => allows(filters.status, member.membership_status)) &&
    (filters.flag.length === 0 || couple.some((member) => member.flags.some((flag) => filters.flag.includes(flag))))
  );
}
