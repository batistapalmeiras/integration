// Local
import { queryKeys } from '../../../lib/queryKeys';
import { useOverview } from './useOverview';
import { loadIntegrationOverview } from './integrationOverview';

export const useGeneralAdminDashboard = () => useOverview(queryKeys.generalAdminDashboard, loadIntegrationOverview);
