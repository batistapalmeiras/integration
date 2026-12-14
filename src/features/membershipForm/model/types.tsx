// Local
import { MembershipEligibility } from '../../../shared/domain/publicMembership';
import { MaritalStatus, Profession } from '../../../shared/domain/memberRecords';
import { Address } from '../../../shared/types/address';
import { ChosenPhoto } from '../../memberPhoto';

export type MembershipFormValues = Address & {
  name: string;
  gender: 'male' | 'female' | '';
  cpf: string;
  birthDate: string;
  maritalStatus: MaritalStatus | '';
  profession: Profession | '';
  phone: string;
  email: string;
  entryType: 'baptism' | 'transfer_letter' | 'acclamation' | 'reconciliation' | '';
  baptismChurch: string;
  lastChurch: string;
  statuteAgreed: boolean;
  ministryInterests: string[];
  wantsToServe: 'yes' | 'no' | '';
  wantsSmallGroup: 'yes' | 'not_now' | 'already' | '';
  smallGroupId: string;
  secretSociety: 'yes' | 'no' | '';
  secretSocietyName: string;
  membershipNote: string;
  photo: ChosenPhoto | null;
};

export interface LastChurchPrompt {
  label: string;
  review: string;
  placeholder: string;
  hint?: string;
}

export type PhoneField = 'hidden' | 'optional' | 'required';

export type InterestPhase = 'identification' | 'form' | 'done';

export type SignupPhase = 'cpf' | 'form' | 'done';

export interface InterestProgress {
  phase: InterestPhase;
  eligibility: MembershipEligibility | null;
}
