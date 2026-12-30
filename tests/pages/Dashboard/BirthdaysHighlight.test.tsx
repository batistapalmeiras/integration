// Libs
import { screen } from '@testing-library/react';
// Local
import { BirthdaysHighlight } from '../../../src/features/dashboard/components/BirthdaysHighlight';
import { todayKey } from '../../../src/shared/domain/dates';
import { listMemberBirthdays } from '../../../src/shared/repositories/birthdays';
import { memberPath } from '../../../src/routes/paths';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/birthdays', () => ({ listMemberBirthdays: vi.fn() }));

describe('birthdays of the week on the dashboard', () => {
  it('opens the profile of each person', async () => {
    vi.mocked(listMemberBirthdays).mockResolvedValue([
      { personId: 'a', name: 'Ana', birthDate: `1985${todayKey().slice(4)}`, phone: null },
    ]);
    renderScreen(<BirthdaysHighlight />, { role: UserRole.GeneralAdmin });

    expect(await screen.findByRole('link', { name: /Ana/ })).toHaveAttribute('href', memberPath('a'));
  });
});
