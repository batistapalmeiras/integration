// Local
import { MemberRecord } from '../../../shared/domain/memberRecords';
import { PersonStatus } from '../../../shared/types/person';
import { ArchivedSort, ContactResult, DetailTab } from './types';

export const ARCHIVED_SORT_OPTIONS: { value: ArchivedSort; label: string }[] = [
  { value: 'name', label: 'Nome (A–Z)' },
  { value: 'archived_desc', label: 'Arquivados mais recentemente' },
  { value: 'archived_asc', label: 'Arquivados há mais tempo' },
];

export const DETAIL_TAB_LABELS: Record<DetailTab, string> = {
  integration: 'Integração',
  membership: 'Conselho',
  makeup: 'Reposição',
};

export const INTEGRATION_REACHED = ['integration', 'membership_pending', 'member'];

export const MEMBERSHIP_REACHED = ['membership_pending', 'member'];

export const NO_ANSWER = 'Sem resposta';

export const NOT_ASKED_ON_FORM: (keyof MemberRecord)[] = ['addressReference', 'councilId'];

export const BAPTISM_FIELDS: (keyof MemberRecord)[] = ['baptismChurch'];

export const CONTACT_STAGES: PersonStatus[] = ['initial_contact', 'retry_contact', 'archived'];

export const COFFEE_STAGES: PersonStatus[] = ['welcome_coffee', 'pending_signup'];

export const CONTACT_PANEL_STAGES: PersonStatus[] = ['initial_contact', 'retry_contact'];

export const MEMBERSHIP_PENDING: PersonStatus = 'membership_pending';

export const RESULT_LABELS: Record<ContactResult, string> = {
  accepted: 'Aceitou o convite',
  declined: 'Recusou',
  no_response: 'Sem resposta',
};
