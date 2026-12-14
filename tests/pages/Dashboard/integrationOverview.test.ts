// Local
import { loadIntegrationOverview } from '../../../src/features/dashboard/services/overview';

vi.mock('../../../src/shared/repositories/cafeSchedule', () => ({ getUpcomingCoffeeRoster: vi.fn().mockResolvedValue(null) }));
vi.mock('../../../src/shared/repositories/classesRoster', () => ({
  listOpenCohorts: vi.fn().mockResolvedValue([]),
}));
vi.mock('../../../src/shared/repositories/lessonMakeups', () => ({ listRecentMakeupNotes: vi.fn().mockResolvedValue([]) }));
vi.mock('../../../src/shared/repositories/integrationPeople', () => ({
  countIntegrationPeopleByStatus: vi.fn().mockResolvedValue({ integration: 8, welcome_coffee: 5 }),
}));
vi.mock('../../../src/shared/repositories/membership', () => ({ countMembershipPending: vi.fn().mockResolvedValue(3) }));

describe('integration overview', () => {
  it('counts everyone waiting for the membership, also who signed up directly and never went through the integration', async () => {
    const { funnel } = await loadIntegrationOverview();

    expect(funnel.membership_pending).toBe(3);
    expect(funnel.integration).toBe(8);
  });
});
