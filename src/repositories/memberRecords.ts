// Local
import { formatCPF, maskCEP, maskPhone, onlyDigits } from 'bp-kit';
import {
  COUNTED_MEMBERSHIP_STATUSES,
  Gender,
  MaritalStatus,
  MemberProfile,
  MemberRecord,
  MembershipStatus,
  toGender,
  toMaritalStatus,
  toMembershipStatus,
} from '../domain/memberRecords';
import { EntryType, toEntryType } from '../types/church';
import { groupNames } from '../domain/communityGroups';
import { ConsolidationState } from '../domain/consolidation';
import { CouncilDate } from '../domain/councils';
import { isMemberFlag, MemberFlag, MemberFlagMark } from '../domain/memberFlags';
import { MemberNeighborhood, neighborhoodOf } from '../domain/neighborhoods';
import { PersonSensitive } from '../domain/personSensitive';
import { supabase } from '../lib/supabase';
import { listConsolidationStates } from './consolidations';
import { PhotoOwner, photoOwnerOf } from './memberPhotos';

export async function countMembers(): Promise<number> {
  const { count, error } = await supabase
    .from('people')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'member')
    .in('membership_status', COUNTED_MEMBERSHIP_STATUSES);
  if (error) throw error;
  return count ?? 0;
}

const PROFILE_COLUMNS = {
  gender: 'gender',
  maritalStatus: 'marital_status',
  addressZip: 'address_zip',
  addressStreet: 'address_street',
  addressNumber: 'address_number',
  addressComplement: 'address_complement',
  addressNeighborhood: 'address_neighborhood',
  addressCity: 'address_city',
  addressState: 'address_state',
  addressReference: 'address_reference',
  cpf: 'cpf',
  baptismChurch: 'baptism_church',
} as const satisfies Record<keyof MemberProfile, string>;

type ProfileKey = keyof typeof PROFILE_COLUMNS;

const ADDRESS_KEYS = [
  'addressZip',
  'addressStreet',
  'addressNumber',
  'addressComplement',
  'addressNeighborhood',
  'addressCity',
  'addressState',
  'addressReference',
] as const satisfies readonly ProfileKey[];

export type MemberAddress = Pick<MemberRecord, (typeof ADDRESS_KEYS)[number]>;

const blankToNull = (value: string) => (value.trim() === '' ? null : value.trim());

const digitsOrNull = (value: string) => blankToNull(onlyDigits(value));

function toMemberProfile(row: Record<string, string | number | boolean | null> | null): MemberProfile {
  const profileRow = row ?? {};
  const profileValues = Object.fromEntries(
    (Object.entries(PROFILE_COLUMNS) as [ProfileKey, string][]).map(([key, column]) => [
      key,
      String(profileRow[column] ?? ''),
    ]),
  ) as Record<ProfileKey, string>;

  return {
    ...profileValues,
    cpf: profileValues.cpf && formatCPF(profileValues.cpf),
    addressZip: profileValues.addressZip && maskCEP(profileValues.addressZip),
    gender: profileValues.gender as Gender | '',
    maritalStatus: profileValues.maritalStatus as MaritalStatus | '',
  };
}

export interface PersonRecords {
  sensitive: PersonSensitive | null;
  memberProfile: MemberProfile | null;
}

export async function getPersonRecords(personId: string): Promise<PersonRecords> {
  const { data, error } = await supabase
    .from('people')
    .select('person_sensitive(*), member_profiles(*)')
    .eq('id', personId)
    .single();
  if (error) throw error;
  return {
    sensitive: data.person_sensitive,
    memberProfile: data.member_profiles ? toMemberProfile(data.member_profiles) : null,
  };
}

interface MemberRecordInfo {
  createdAt: string;
  origin: string;
  visitedOn: string | null;
  membershipInterestSentAt: string | null;
  communityJoins: CommunityJoin[];
  council: CouncilDate | null;
  photo: PhotoOwner | null;
}

interface CommunityJoin {
  kind: 'small_group' | 'ministry';
  name: string;
  joinedAt: string;
}

interface MemberCommunity {
  smallGroupIds: string[];
  smallGroupNames: string[];
  ministryIds: string[];
  ministryNames: string[];
  leaderOfSmallGroupIds: string[];
  hostOfSmallGroupIds: string[];
  leaderOfMinistryIds: string[];
}

export interface MemberPage {
  record: MemberRecord;
  info: MemberRecordInfo;
  community: MemberCommunity;
  flags: MemberFlagMark[];
  registrationConfirmedAt: string | null;
}

const MEMBER_PAGE_COLUMNS =
  'name, phone, email, membership_status, entry_type, council_id, created_at, origin, visited_on, membership_interest_sent_at, council:councils(id, meeting_date), member_profiles(*), person_sensitive(birth_date, origin_church), person_small_groups!person_small_groups_person_id_fkey(created_at, small_group:small_groups!person_small_groups_small_group_id_fkey(id, name)), person_ministries(created_at, ministry:ministries!person_ministries_ministry_id_fkey(id, name)), member_flags(flag, created_at)';

export async function getMemberPage(personId: string): Promise<MemberPage> {
  const [memberResult, roles, ministryLeaders] = await Promise.all([
    supabase.from('people').select(MEMBER_PAGE_COLUMNS).eq('id', personId).single(),
    supabase.from('small_group_roles').select('small_group_id, role').eq('person_id', personId),
    supabase.from('ministry_leaders').select('ministry_id').eq('person_id', personId),
  ]);
  if (memberResult.error) throw memberResult.error;
  const member = memberResult.data;
  if (roles.error) throw roles.error;
  if (ministryLeaders.error) throw ministryLeaders.error;

  const smallGroups = groupNames(member.person_small_groups.flatMap((link) => (link.small_group ? [link.small_group] : [])));
  const ministries = groupNames(member.person_ministries.flatMap((link) => (link.ministry ? [link.ministry] : [])));

  return {
    record: {
      ...toMemberProfile(member.member_profiles),
      name: member.name,
      phone: member.phone ? maskPhone(member.phone) : '',
      email: member.email ?? '',
      membershipStatus: toMembershipStatus(member.membership_status ?? ''),
      birthDate: member.person_sensitive?.birth_date ?? '',
      entryType: toEntryType(member.entry_type) ?? '',
      originChurch: member.person_sensitive?.origin_church ?? '',
      councilId: member.council_id ?? '',
    },
    info: {
      createdAt: member.created_at,
      origin: member.origin,
      visitedOn: member.visited_on,
      membershipInterestSentAt: member.membership_interest_sent_at,
      communityJoins: [
        ...member.person_small_groups.flatMap((link) =>
          link.small_group
            ? [{ kind: 'small_group' as const, name: link.small_group.name, joinedAt: link.created_at }]
            : [],
        ),
        ...member.person_ministries.flatMap((link) =>
          link.ministry ? [{ kind: 'ministry' as const, name: link.ministry.name, joinedAt: link.created_at }] : [],
        ),
      ],
      council: member.council ? { id: member.council.id, meetingDate: member.council.meeting_date } : null,
      photo: photoOwnerOf(personId, member.member_profiles),
    },
    community: {
      smallGroupIds: smallGroups.ids,
      smallGroupNames: smallGroups.names,
      ministryIds: ministries.ids,
      ministryNames: ministries.names,
      leaderOfSmallGroupIds: roles.data.filter((row) => row.role === 'leader').map((row) => row.small_group_id),
      hostOfSmallGroupIds: roles.data.filter((row) => row.role === 'host').map((row) => row.small_group_id),
      leaderOfMinistryIds: ministryLeaders.data.map((row) => row.ministry_id),
    },
    flags: member.member_flags.flatMap(({ flag, created_at }) =>
      isMemberFlag(flag) ? [{ flag, flaggedAt: created_at }] : [],
    ),
    registrationConfirmedAt: member.member_profiles?.registration_confirmed_at ?? null,
  };
}

export async function setRegistrationConfirmed(personId: string, confirmed: boolean): Promise<void> {
  const { error } = await supabase
    .from('member_profiles')
    .upsert(
      { person_id: personId, registration_confirmed_at: confirmed ? new Date().toISOString() : null },
      { onConflict: 'person_id' },
    );
  if (error) throw error;
}

function profileRow<K extends ProfileKey>(record: Pick<MemberProfile, K>, keys: readonly K[]): Record<string, string | null> {
  return Object.fromEntries(
    keys.map((key) => [
      PROFILE_COLUMNS[key],
      key === 'cpf' || key === 'addressZip' ? digitsOrNull(record[key]) : blankToNull(record[key]),
    ]),
  );
}

export async function saveMemberAddress(personId: string, address: MemberAddress): Promise<void> {
  const { error } = await supabase
    .from('member_profiles')
    .upsert({ person_id: personId, ...profileRow(address, ADDRESS_KEYS) }, { onConflict: 'person_id' });
  if (error) throw error;
}

export async function saveMemberRecord(personId: string, record: MemberRecord): Promise<void> {
  const profile = profileRow(record, Object.keys(PROFILE_COLUMNS) as ProfileKey[]);

  const results = await Promise.all([
    supabase
      .from('people')
      .update({
        name: record.name.trim(),
        phone: digitsOrNull(record.phone),
        email: blankToNull(record.email),
        membership_status: record.membershipStatus,
        entry_type: record.entryType || null,
        council_id: record.councilId || null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', personId),
    supabase.from('member_profiles').upsert({ person_id: personId, ...profile }),
    supabase.from('person_sensitive').upsert({
      person_id: personId,
      birth_date: blankToNull(record.birthDate),
      origin_church: blankToNull(record.originChurch),
      updated_at: new Date().toISOString(),
    }),
  ]);
  const failure = results.find((result) => result.error)?.error;
  if (failure) throw failure;
}

export interface MemberRow {
  id: string;
  name: string;
  phone: string | null;
  entry_type: EntryType | null;
  membership_status: MembershipStatus;
  photo: PhotoOwner | null;
  flags: MemberFlag[];
  consolidation: ConsolidationState | null;
  birthDate: string | null;
  gender: Gender | null;
  maritalStatus: MaritalStatus | null;
  inSmallGroup: boolean;
  inMinistry: boolean;
  registrationConfirmed: boolean;
  neighborhood: MemberNeighborhood | null;
}

export async function listMemberRows(): Promise<MemberRow[]> {
  const [{ data, error }, consolidations] = await Promise.all([
    supabase
      .from('people')
      .select('id, name, phone, entry_type, membership_status, member_profiles(photo_updated_at, photo_folder, gender, marital_status, registration_confirmed_at, address_city, address_neighborhood), member_flags(flag), person_sensitive(birth_date), person_small_groups!person_small_groups_person_id_fkey(small_group_id), person_ministries(ministry_id)')
      .eq('status', 'member')
      .order('name', { ascending: true }),
    listConsolidationStates(),
  ]);
  if (error) throw error;
  return (data ?? []).map(
    ({ member_profiles: profile, member_flags: flags, person_sensitive: sensitive, person_small_groups: smallGroups, person_ministries: ministries, ...row }) => ({
      ...row,
      entry_type: toEntryType(row.entry_type),
      membership_status: toMembershipStatus(row.membership_status ?? ''),
      photo: photoOwnerOf(row.id, profile),
      flags: flags.map((item) => item.flag).filter(isMemberFlag),
      consolidation: consolidations[row.id] ?? null,
      inSmallGroup: smallGroups.length > 0,
      inMinistry: ministries.length > 0,
      registrationConfirmed: profile?.registration_confirmed_at != null,
      neighborhood: neighborhoodOf(profile?.address_city ?? null, profile?.address_neighborhood ?? null),
      birthDate: sensitive?.birth_date ?? null,
      gender: toGender(profile?.gender ?? null),
      maritalStatus: toMaritalStatus(profile?.marital_status ?? null),
    }),
  );
}
