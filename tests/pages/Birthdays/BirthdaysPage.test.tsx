// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { todayKey } from '../../../src/shared/domain/dates';
import { BirthdaysPage } from '../../../src/features/birthdays';
import { listMemberBirthdays } from '../../../src/shared/repositories/birthdays';
import { AppRoute } from '../../../src/routes/paths';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/birthdays', () => ({ listMemberBirthdays: vi.fn() }));

const YEAR = todayKey().slice(0, 4);
const MARCH = `${AppRoute.Birthdays}?month=3`;

describe('birthdays page', () => {
  beforeEach(() => {
    vi.mocked(listMemberBirthdays).mockResolvedValue([
      { personId: 'a', name: 'Ana', birthDate: '1985-03-20', phone: '31988887777' },
      { personId: 'b', name: 'Bruno', birthDate: '1990-03-02', phone: null },
      { personId: 'c', name: 'Carla', birthDate: '1970-04-01', phone: '31911112222' },
    ]);
  });

  it('shows the month birthdays in day order, under the current year', async () => {
    renderScreen(<BirthdaysPage />, { role: UserRole.GeneralAdmin, route: MARCH });
    expect(await screen.findByText(`Aniversariantes ${YEAR}`)).toBeInTheDocument();
    const names = screen.getAllByText(/^(Ana|Bruno|Carla)$/).map((node) => node.textContent);
    expect(names).toEqual(['Bruno', 'Ana']);
    expect(screen.getByText('2 pessoas')).toBeInTheDocument();
  });

  it('copies date, name and phone for each person', async () => {
    const user = userEvent.setup();
    renderScreen(<BirthdaysPage />, { role: UserRole.GeneralAdmin, route: MARCH });
    await user.click(await screen.findByRole('button', { name: /Copiar lista/ }));
    expect(await navigator.clipboard.readText()).toBe(
      [`Aniversariantes de março de ${YEAR}`, '02/03 · Bruno · sem celular', '20/03 · Ana · (31) 98888-7777'].join(
        '\n\n',
      ),
    );
    expect(await screen.findByText('Lista copiada')).toBeInTheDocument();
  });

  it('picks any month from the row of months on the desktop', async () => {
    const user = userEvent.setup();
    renderScreen(<BirthdaysPage />, { role: UserRole.GeneralAdmin, route: `${AppRoute.Birthdays}?month=12` });
    expect(await screen.findByRole('button', { name: 'Dezembro' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Março' }));
    expect(screen.getByRole('button', { name: 'Março' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('goes from December to January with the arrows on phone and tablet', async () => {
    const desktopMatchMedia = window.matchMedia;
    window.matchMedia = (query: string) => ({ ...desktopMatchMedia(query), matches: query.includes('max-width') });
    try {
      const user = userEvent.setup();
      renderScreen(<BirthdaysPage />, { role: UserRole.GeneralAdmin, route: `${AppRoute.Birthdays}?month=12` });
      await user.click(await screen.findByRole('button', { name: 'Próximo mês' }));
      expect(await screen.findByText('Janeiro')).toBeInTheDocument();
    } finally {
      window.matchMedia = desktopMatchMedia;
    }
  });
});
