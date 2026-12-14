// Local
import { INTEGRATION_FUNNEL } from './constants';
import { FunnelCounts } from './types';

export function countInIntegration(counts: FunnelCounts): number {
  return INTEGRATION_FUNNEL.filter((stage) => stage.status !== 'membership_pending').reduce(
    (sum, stage) => sum + (counts[stage.status] ?? 0),
    0,
  );
}
