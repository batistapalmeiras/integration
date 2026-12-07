// Libs
import {
  Archive,
  Check,
  ClipboardList,
  Clock,
  Coffee,
  GraduationCap,
  PhoneCall,
  RotateCcw,
  Send,
  UserCheck,
} from 'lucide-react';
import type { ComponentType } from 'react';
import { keyParser } from '../lib/parse';

export type PersonStatus =
  | 'initial_contact'
  | 'retry_contact'
  | 'welcome_coffee'
  | 'pending_signup'
  | 'integration'
  | 'membership_pending'
  | 'member'
  | 'archived';

export interface Person {
  id: string;
  name: string;
  phone: string | null;
  age: number | null;
  email: string | null;
  status: PersonStatus;
  whatsapp_opened_at: string | null;
  class_invite_sent_at: string | null;
  signup_window_from: string | null;
  membership_interest_sent_at: string | null;
  entry_type: string | null;
  coffee_retry_used: boolean;
  origin: string;
  membership_status: string | null;
  visited_on: string | null;
  created_at: string;
  updated_at: string;
}

export type StatusTone = 'success' | 'warning' | 'info' | 'danger' | 'muted';

export const STATUS_META: Record<
  PersonStatus,
  { label: string; compactLabel?: string; tone: StatusTone; icon: ComponentType<{ size?: number }> }
> = {
  initial_contact: { label: 'Contato Inicial', tone: 'info', icon: PhoneCall },
  retry_contact: { label: 'Retomar Contato', tone: 'warning', icon: RotateCcw },
  welcome_coffee: { label: 'Café de Boas-vindas', compactLabel: 'Café', tone: 'info', icon: Coffee },
  pending_signup: { label: 'Aguardando inscrição', compactLabel: 'Inscrição', tone: 'warning', icon: ClipboardList },
  integration: { label: 'Integração', tone: 'info', icon: GraduationCap },
  membership_pending: { label: 'Conselho', tone: 'success', icon: Check },
  member: { label: 'Membro', tone: 'success', icon: UserCheck },
  archived: { label: 'Arquivado', tone: 'danger', icon: Archive },
};

export const STATUS_LABELS: Record<string, string> = Object.fromEntries(
  Object.entries(STATUS_META).map(([status, meta]) => [status, meta.label]),
);

export const VISITOR_QUEUE_STATUSES: PersonStatus[] = ['initial_contact', 'retry_contact'];

const AWAITING_REPLY_META = {
  label: 'Aguardando Retorno',
  compactLabel: 'Aguardando',
  tone: 'warning' as StatusTone,
  icon: Clock,
};

const AWAITING_CLASS_SIGNUP_META = {
  label: 'Convite Enviado',
  compactLabel: 'Convite enviado',
  tone: 'info' as StatusTone,
  icon: Send,
};

const AWAITING_MEMBERSHIP_INTEREST_META = {
  label: 'Ficha Enviada',
  compactLabel: 'Ficha enviada',
  tone: 'info' as StatusTone,
  icon: Send,
};

export type ClassProgressStatus = 'awaiting_makeup' | 'awaiting_form' | 'form_filled';

export const CLASS_PROGRESS_META: Record<
  ClassProgressStatus,
  { label: string; compactLabel: string; tone: StatusTone; icon: ComponentType<{ size?: number }> }
> = {
  awaiting_makeup: { label: 'Aguardando Reposição', compactLabel: 'Reposição', tone: 'warning', icon: RotateCcw },
  awaiting_form: { label: 'Aguardando Ficha', compactLabel: 'Ficha pendente', tone: 'warning', icon: ClipboardList },
  form_filled: { label: 'Ficha Preenchida', compactLabel: 'Ficha preenchida', tone: 'success', icon: ClipboardList },
};

export interface DisplayStatusInput {
  status: PersonStatus;
  class_progress?: ClassProgressStatus | null;
  whatsapp_opened_at?: string | null;
  class_invite_sent_at?: string | null;
  membership_interest_sent_at?: string | null;
}

function isAwaitingReply(person: DisplayStatusInput): boolean {
  return (person.status === 'initial_contact' || person.status === 'retry_contact') && !!person.whatsapp_opened_at;
}

function isAwaitingClassSignup(person: DisplayStatusInput): boolean {
  return person.status === 'pending_signup' && !!person.class_invite_sent_at;
}

function isAwaitingMembershipInterest(person: DisplayStatusInput): boolean {
  return person.status === 'integration' && !!person.membership_interest_sent_at;
}

export function getDisplayStatusMeta(person: DisplayStatusInput) {
  if (person.class_progress) return CLASS_PROGRESS_META[person.class_progress];
  if (isAwaitingReply(person)) return AWAITING_REPLY_META;
  if (isAwaitingClassSignup(person)) return AWAITING_CLASS_SIGNUP_META;
  if (isAwaitingMembershipInterest(person)) return AWAITING_MEMBERSHIP_INTEREST_META;
  return STATUS_META[person.status];
}

const PIPELINE_ORDER = new Map(Object.keys(STATUS_META).map((status, index) => [status as PersonStatus, index]));

interface PipelineSortInput extends DisplayStatusInput {
  name: string;
}

export function comparePeopleByPipeline(a: PipelineSortInput, b: PipelineSortInput): number {
  return (
    PIPELINE_ORDER.get(a.status)! - PIPELINE_ORDER.get(b.status)! ||
    Number(isAwaitingReply(a)) - Number(isAwaitingReply(b)) ||
    Number(isAwaitingClassSignup(a)) - Number(isAwaitingClassSignup(b)) ||
    Number(isAwaitingMembershipInterest(a)) - Number(isAwaitingMembershipInterest(b)) ||
    a.name.localeCompare(b.name, 'pt-BR')
  );
}

export const toPersonStatus = keyParser(STATUS_META, 'Status de pessoa');

export interface PersonProfileSummary {
  coffee: { date: string; attended: boolean } | null;
  cohort: { name: string; enrolledOn: string } | null;
  smallGroupIds: string[];
  smallGroupNames: string[];
  ministryNames: string[];
  ministryIds: string[];
}

export interface PersonWithProfile {
  person: Person;
  profile: PersonProfileSummary;
}

export const EMPTY_PROFILE: PersonProfileSummary = {
  coffee: null,
  cohort: null,
  smallGroupIds: [],
  smallGroupNames: [],
  ministryNames: [],
  ministryIds: [],
};
