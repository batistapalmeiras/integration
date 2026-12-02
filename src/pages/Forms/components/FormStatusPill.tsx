// Components
import { TonePill } from '../../../components/StatusPill';
// Local
import { STATUS_LABELS } from '../domain';
import { FormStatus } from '../types';

const TONES: Record<FormStatus, string> = {
  scheduled: 'info',
  open: 'success',
  closed: 'neutral',
};

export function FormStatusPill({ status }: { status: FormStatus }) {
  return <TonePill $tone={TONES[status]}>{STATUS_LABELS[status]}</TonePill>;
}
