// Local
import { queryKeys } from '../../../shared/lib/queryKeys';
import { loadIntegrationOverview } from '../services/overview';
import { useOverview } from './useOverview';

export const useGeneralAdminOverview = () => useOverview(queryKeys.generalAdminDashboard, loadIntegrationOverview);
