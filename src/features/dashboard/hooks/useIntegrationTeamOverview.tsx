// Local
import { queryKeys } from '../../../lib/queryKeys';
import { loadIntegrationTeamOverview } from '../services/overview';
import { useOverview } from './useOverview';

export const useIntegrationTeamOverview = () =>
  useOverview(queryKeys.integrationTeamDashboard, loadIntegrationTeamOverview);
