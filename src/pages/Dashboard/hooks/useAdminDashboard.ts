// Local
import { countActiveVolunteers } from '../../../repositories/volunteers';
import { queryKeys } from '../../../lib/queryKeys';
import { useOverview } from './useOverview';
import { IntegrationOverview, loadIntegrationOverview } from './integrationOverview';

interface Overview extends IntegrationOverview {
  volunteers: number;
}

async function loadOverview(): Promise<Overview> {
  const [integration, volunteers] = await Promise.all([loadIntegrationOverview(), countActiveVolunteers()]);
  return { ...integration, volunteers };
}

export const useAdminDashboard = () => useOverview(queryKeys.adminDashboard, loadOverview);
