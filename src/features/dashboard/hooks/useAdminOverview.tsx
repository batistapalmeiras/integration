// Local
import { queryKeys } from '../../../lib/queryKeys';
import { loadAdminOverview } from '../services/overview';
import { useOverview } from './useOverview';

export const useAdminOverview = () => useOverview(queryKeys.adminDashboard, loadAdminOverview);
