// Local
import { MembershipFormValues } from '../../membershipForm';

export type UpdateStep = 'personal' | 'contact' | 'address' | 'profession';

export interface MemberUpdateSession {
  cpf: string;
  confirmed: boolean;
  step: number;
  values: MembershipFormValues;
}
