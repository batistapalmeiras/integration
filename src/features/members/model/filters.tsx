// Local
import { Couple, MemberGrouping } from '../../../shared/domain/couples';
import { MemberRow } from '../../../shared/domain/memberRecords';
import { ageGroupOf, ageOn } from '../../../shared/domain/ageGroups';
import { isProfessionUnspecified } from '../../../shared/domain/professionFilter';
import { isMissingCommunity } from '../../../shared/domain/missingCommunity';
import { matchesNameOrPhone } from '../../../shared/domain/search';
import { sameItems } from '../../../shared/lib/sameItems';
import { MemberFilters } from './types';
import { DEFAULT_MEMBER_FILTERS, FILTERS_BY_GROUPING, NO_MEMBER_FILTERS } from './constants';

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

function allows<T>(chosen: T[], value: T | null) {
  return chosen.length === 0 || (value !== null && chosen.includes(value));
}

export function matchesMember(member: MemberRow, filters: MemberFilters, search: string, today: string): boolean {
  return (
    matchesNameOrPhone(member, search) &&
    allows(filters.status, member.membership_status) &&
    allows(filters.entryType, member.entry_type) &&
    allows(filters.gender, member.gender) &&
    allows(filters.maritalStatus, member.maritalStatus) &&
    allows(filters.ageGroup, member.birthDate ? ageGroupOf(ageOn(member.birthDate, today)) : null) &&
    (filters.profession.length === 0 || isProfessionUnspecified(member.profession)) &&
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
