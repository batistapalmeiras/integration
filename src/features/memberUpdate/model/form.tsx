// Libs
import { formatCPF } from 'bp-kit';
// Local
import { MemberUpdateAnswers, SavedMemberData } from '../../../shared/domain/memberUpdate';
import { EMPTY_MEMBERSHIP_FORM, MembershipFormValues } from '../../membershipForm';

export function prefilledValues(cpf: string, saved: SavedMemberData): MembershipFormValues {
  return { ...EMPTY_MEMBERSHIP_FORM, name: saved.name, cpf: formatCPF(cpf) };
}

export function toUpdateAnswers(values: MembershipFormValues): MemberUpdateAnswers {
  return {
    cpf: values.cpf,
    name: values.name,
    gender: values.gender,
    birthDate: values.birthDate,
    maritalStatus: values.maritalStatus,
    profession: values.profession,
    phone: values.phone,
    email: values.email,
    zip: values.zip,
    street: values.street,
    number: values.number,
    complement: values.complement,
    neighborhood: values.neighborhood,
    city: values.city,
    state: values.state,
  };
}
