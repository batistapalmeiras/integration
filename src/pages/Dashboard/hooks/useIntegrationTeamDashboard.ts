// Local
import { getUpcomingCoffeeRoster } from '../../../repositories/cafeSchedule';
import {
  countIntegrationPeopleByStatus,
  countIntegrationPeopleCreatedSince,
} from '../../../repositories/integrationPeople';
import { queryKeys } from '../../../lib/queryKeys';
import { UpcomingCoffee } from '../components/AgendaPanel';
import { FunnelCounts } from '../components/FunnelSection';
import { useOverview } from './useOverview';

const NEW_PEOPLE_WINDOW_DAYS = 7;

interface Overview {
  funnel: FunnelCounts;
  newThisWeek: number;
  coffee: UpcomingCoffee | null;
}

async function loadOverview(): Promise<Overview> {
  const since = new Date(Date.now() - NEW_PEOPLE_WINDOW_DAYS * 24 * 60 * 60 * 1000);
  const [funnel, newThisWeek, coffee] = await Promise.all([
    countIntegrationPeopleByStatus(),
    countIntegrationPeopleCreatedSince(since),
    getUpcomingCoffeeRoster(),
  ]);
  return { funnel, newThisWeek, coffee };
}

export const useIntegrationTeamDashboard = () => useOverview(queryKeys.integrationTeamDashboard, loadOverview);
