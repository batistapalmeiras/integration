// Libs
import { text } from 'bp-kit';
// Local
import { COUNCIL_APPROVAL_LABEL } from '../../../shared/domain/councils';
import {
  GENDER_LABELS,
  MARITAL_STATUS_LABELS,
  MEMBERSHIP_STATUS_LABELS,
  PROFESSION_LABELS,
} from '../../../shared/domain/memberRecords';
import { ENTRY_TYPE_LABELS, MEMBERSHIP_ANSWER_LABELS } from '../../../shared/types/church';
import { addressLines } from './address';
import { RecordSection } from './types';

export const MEMBER_RECORD_SECTIONS: RecordSection[] = [
  {
    id: 'membership',
    title: 'Situação do membro',
    fields: [{ name: 'membershipStatus', label: 'Situação', kind: 'select', labels: MEMBERSHIP_STATUS_LABELS }],
  },
  {
    id: 'contact',
    title: 'Contato',
    fields: [
      { name: 'phone', label: 'Celular', kind: 'phone' },
      { name: 'email', label: text.fields.email, kind: 'email', wide: true },
    ],
  },
  {
    id: 'personal',
    title: 'Dados pessoais',
    fields: [
      { name: 'name', label: text.fields.name, kind: 'text', placeholder: text.fields.fullName, wide: true },
      { name: 'cpf', label: 'CPF', kind: 'text', numeric: true, mask: 'cpf', placeholder: '000.000.000-00' },
      { name: 'birthDate', label: 'Nascimento', kind: 'date' },
      { name: 'gender', label: 'Sexo', kind: 'select', labels: GENDER_LABELS, emptyLabel: 'Não informado' },
      {
        name: 'maritalStatus',
        label: 'Estado civil',
        kind: 'select',
        labels: MARITAL_STATUS_LABELS,
        emptyLabel: 'Não informado',
      },
      {
        name: 'profession',
        label: 'Profissão',
        kind: 'select',
        labels: PROFESSION_LABELS,
        emptyLabel: 'Não informado',
        searchable: true,
      },
    ],
  },
  {
    id: 'church',
    title: 'Vida na igreja',
    fields: [
      { name: 'baptismChurch', label: 'Igreja do batismo', kind: 'text', wide: true },
      {
        name: 'entryType',
        label: MEMBERSHIP_ANSWER_LABELS.entryType,
        kind: 'select',
        labels: ENTRY_TYPE_LABELS,
        emptyLabel: 'Não informado',
      },
      { name: 'originChurch', label: MEMBERSHIP_ANSWER_LABELS.originChurch, kind: 'text', wide: true },
      { name: 'councilId', label: COUNCIL_APPROVAL_LABEL, kind: 'council' },
    ],
  },
  {
    id: 'address',
    title: 'Endereço',
    summary: addressLines,
    fields: [
      { name: 'addressZip', label: 'CEP', kind: 'zip' },
      { name: 'addressStreet', label: 'Rua', kind: 'text' },
      { name: 'addressNumber', label: 'Número', kind: 'text' },
      { name: 'addressComplement', label: 'Complemento', kind: 'text' },
      { name: 'addressNeighborhood', label: 'Bairro', kind: 'text' },
      { name: 'addressCity', label: 'Cidade', kind: 'text' },
      { name: 'addressState', label: 'Estado', kind: 'text', placeholder: 'MG', maxLength: 2 },
      { name: 'addressReference', label: 'Ponto de referência', kind: 'text' },
    ],
  },
];
