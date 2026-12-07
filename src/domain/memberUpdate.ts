// Local
import { Address } from '../types/address';

export interface MemberUpdateAnswers extends Address {
  cpf: string;
  name: string;
  gender: string;
  birthDate: string;
  maritalStatus: string;
  profession: string;
  phone: string;
  email: string;
}

export interface SavedMemberData extends Address {
  name: string;
  gender: string;
  birthDate: string;
  maritalStatus: string;
  profession: string;
  phone: string;
  email: string;
  confirmed: boolean;
}
