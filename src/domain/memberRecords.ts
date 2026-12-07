// Local
import { keyParser, optional } from '../lib/parse';
import { EntryType } from '../types/church';
import { CouncilDate } from './councils';
import { MemberFlag, MemberFlagMark } from './memberFlags';
import { PhotoOwner } from './memberPhotos';
import { MemberNeighborhood } from './neighborhoods';
import { toOptions } from './text';

export type MembershipStatus = 'active' | 'transferred' | 'removed' | 'deceased';

export const COUNTED_MEMBERSHIP_STATUSES: MembershipStatus[] = ['active'];

export const MEMBERSHIP_STATUS_LABELS: Record<MembershipStatus, string> = {
  active: 'Ativo',
  transferred: 'Transferido',
  removed: 'Desligado',
  deceased: 'Falecido',
};

export const MEMBERSHIP_STATUS_TONES: Record<MembershipStatus, 'success' | 'neutral'> = {
  active: 'success',
  transferred: 'neutral',
  removed: 'neutral',
  deceased: 'neutral',
};

export type Gender = 'male' | 'female';

export const GENDER_LABELS: Record<Gender, string> = {
  male: 'Masculino',
  female: 'Feminino',
};

export type MaritalStatus = 'single' | 'married' | 'widowed' | 'divorced' | 'stable_union';

export const MARITAL_STATUS_LABELS: Record<MaritalStatus, string> = {
  single: 'Solteiro(a)',
  married: 'Casado(a)',
  divorced: 'Divorciado(a)',
  widowed: 'Viúvo(a)',
  stable_union: 'União estável',
};

export const PROFESSIONS = [
  'administration',
  'agribusiness',
  'arts_communication',
  'commerce',
  'construction_engineering',
  'education',
  'food_hospitality',
  'health',
  'homemaker',
  'industry',
  'law',
  'public_safety',
  'retired',
  'self_employed',
  'services',
  'student',
  'technology',
  'transport',
  'unemployed',
  'other',
] as const;

export type Profession = (typeof PROFESSIONS)[number];

export const PROFESSION_LABELS: Record<Profession, string> = {
  administration: 'Administração e finanças',
  agribusiness: 'Agropecuária',
  arts_communication: 'Artes, comunicação e design',
  commerce: 'Comércio e vendas',
  construction_engineering: 'Construção civil e engenharia',
  education: 'Educação',
  food_hospitality: 'Alimentação e hotelaria',
  health: 'Saúde',
  homemaker: 'Do lar',
  industry: 'Indústria',
  law: 'Direito',
  public_safety: 'Segurança pública',
  retired: 'Aposentado(a)',
  self_employed: 'Autônomo(a) ou empreendedor(a)',
  services: 'Serviços gerais, limpeza e manutenção',
  student: 'Estudante',
  technology: 'Tecnologia',
  transport: 'Transporte e logística',
  unemployed: 'Desempregado(a)',
  other: 'Outra',
};

export function toProfession(value: string): Profession | '' {
  return PROFESSIONS.find((profession) => profession === value) ?? '';
}

export const GENDER_OPTIONS = toOptions(GENDER_LABELS);

export const MARITAL_STATUS_OPTIONS = toOptions(MARITAL_STATUS_LABELS);

export const PROFESSION_OPTIONS = toOptions(PROFESSION_LABELS);

export interface MemberRecord {
  name: string;
  phone: string;
  email: string;
  membershipStatus: MembershipStatus;
  birthDate: string;
  gender: Gender | '';
  maritalStatus: MaritalStatus | '';
  profession: Profession | '';
  addressZip: string;
  addressStreet: string;
  addressNumber: string;
  addressComplement: string;
  addressNeighborhood: string;
  addressCity: string;
  addressState: string;
  addressReference: string;
  cpf: string;
  baptismChurch: string;
  entryType: EntryType | '';
  originChurch: string;
  councilId: string;
}

export type MemberProfile = Pick<
  MemberRecord,
  | 'gender'
  | 'maritalStatus'
  | 'profession'
  | 'addressZip'
  | 'addressStreet'
  | 'addressNumber'
  | 'addressComplement'
  | 'addressNeighborhood'
  | 'addressCity'
  | 'addressState'
  | 'addressReference'
  | 'cpf'
  | 'baptismChurch'
>;

export const toMembershipStatus = keyParser(MEMBERSHIP_STATUS_LABELS, 'Situação do membro');

export const toGender = optional(keyParser(GENDER_LABELS, 'Sexo'));

export const genderOrNull = (value: string | null): Gender | null =>
  value === 'male' || value === 'female' ? value : null;

export const toMaritalStatus = optional(keyParser(MARITAL_STATUS_LABELS, 'Estado civil'));

export const canLeavePhoneEmpty = (origin: string | undefined) => origin === 'membership_signup';

export const ADDRESS_KEYS = [
  'addressZip',
  'addressStreet',
  'addressNumber',
  'addressComplement',
  'addressNeighborhood',
  'addressCity',
  'addressState',
  'addressReference',
] as const satisfies readonly (keyof MemberProfile)[];

export type MemberAddress = Pick<MemberRecord, (typeof ADDRESS_KEYS)[number]>;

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

export interface MemberRow {
  id: string;
  name: string;
  phone: string | null;
  entry_type: EntryType | null;
  membership_status: MembershipStatus;
  photo: PhotoOwner | null;
  flags: MemberFlag[];
  birthDate: string | null;
  gender: Gender | null;
  maritalStatus: MaritalStatus | null;
  inSmallGroup: boolean;
  inMinistry: boolean;
  registrationConfirmed: boolean;
  neighborhood: MemberNeighborhood | null;
}
