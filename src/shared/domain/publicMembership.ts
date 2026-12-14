// Local
import { Address } from '../types/address';

export interface MembershipEligibility {
  lessonsAttended: number;
  lessonsTotal: number;
}

export interface SavedMembershipAnswers extends Address {
  email: string;
  birthDate: string;
  gender: string;
  cpf: string;
  maritalStatus: string;
  profession: string;
  entryType: string;
  baptismChurch: string;
  originChurch: string;
  previousChurch: string;
  baptismInfo: string;
  maritalStatusStory: string;
  ministryInterests: string[];
  wantsSmallGroup: string;
  smallGroupId: string;
  secretSociety: string;
  membershipNote: string;
}

export interface MembershipInterestCheck extends MembershipEligibility {
  name: string;
  alreadySubmitted: boolean;
  saved: SavedMembershipAnswers;
}

export interface MembershipFormAnswers extends Address {
  name: string;
  gender: string;
  cpf: string;
  birthDate: string;
  maritalStatus: string;
  profession: string;
  phone: string;
  email: string;
  entryType: string;
  baptismChurch: string;
  lastChurch: string;
  ministryInterests: string[];
  wantsSmallGroup: string;
  smallGroupId: string | null;
  secretSociety: string;
  membershipNote: string;
  photoToken: string;
}

export interface SmallGroupOption {
  id: string;
  name: string;
  leaders: string[];
}
