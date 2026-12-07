// Libs
import { formatCPF, maskCEP, maskPhone } from 'bp-kit';
// Local
import { toGender, toMaritalStatus, toProfession } from '../../../domain/memberRecords';
import { MemberUpdateAnswers, SavedMemberData } from '../../../domain/memberUpdate';
import { EMPTY_MEMBERSHIP_FORM, MembershipFormValues } from '../../membershipForm';

export function prefilledValues(cpf: string, saved: SavedMemberData): MembershipFormValues {
  return {
    ...EMPTY_MEMBERSHIP_FORM,
    name: saved.name,
    cpf: formatCPF(cpf),
    gender: toGender(saved.gender || null) ?? '',
    birthDate: saved.birthDate,
    maritalStatus: toMaritalStatus(saved.maritalStatus || null) ?? '',
    profession: toProfession(saved.profession),
    phone: saved.phone && maskPhone(saved.phone),
    email: saved.email,
    zip: saved.zip && maskCEP(saved.zip),
    street: saved.street,
    number: saved.number,
    complement: saved.complement,
    neighborhood: saved.neighborhood,
    city: saved.city,
    state: saved.state,
  };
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
