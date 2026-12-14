// Libs
import { screen } from '@testing-library/react';
// Local
import { clearQueries } from '../../../src/shared/lib/queryCache';
import { SmallGroupsPage } from '../../../src/features/community/pages/SmallGroups';
import { countSmallGroupPeople, listSmallGroupsWithCounts } from '../../../src/shared/repositories/communityGroups';
import { countMembers } from '../../../src/shared/repositories/memberRecords';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/memberRecords', () => ({ countMembers: vi.fn() }));
vi.mock('../../../src/shared/repositories/communityGroups', () => ({
  listSmallGroupsWithCounts: vi.fn(),
  countSmallGroupPeople: vi.fn(),
  createSmallGroup: vi.fn(),
}));

describe('small groups page', () => {
  afterEach(() => clearQueries());

  it('shows the small groups, the people in them and their share of the members', async () => {
    vi.mocked(listSmallGroupsWithCounts).mockResolvedValue([
      { id: 'g1', name: 'Doris', meetingDay: 'tuesday', peopleCount: 7 },
      { id: 'g2', name: 'Marcos', meetingDay: 'thursday', peopleCount: 7 },
    ]);
    vi.mocked(countSmallGroupPeople).mockResolvedValue(12);
    vi.mocked(countMembers).mockResolvedValue(48);

    renderScreen(<SmallGroupsPage />, { role: UserRole.GeneralAdmin });

    expect(await screen.findByText('2 PGs')).toBeInTheDocument();
    expect(await screen.findByText('12 pessoas')).toBeInTheDocument();
    expect(await screen.findByText('25% membros')).toBeInTheDocument();
  });
});
