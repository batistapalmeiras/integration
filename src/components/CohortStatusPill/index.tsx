// Local
import { COHORT_STATUS_LABELS, CohortStatus } from '../../domain/classesRoster';
import { TonePill } from '../StatusPill';

export function CohortStatusPill({ status }: { status: CohortStatus }) {
  return <TonePill $tone={status === 'active' ? 'success' : 'neutral'}>{COHORT_STATUS_LABELS[status]}</TonePill>;
}
