// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { MembersFiltersModal } from '../../../src/pages/Members/components/MembersFiltersModal';
import { DEFAULT_MEMBER_FILTERS, NO_MEMBER_FILTERS } from '../../../src/pages/Members/filters';
import { UserRole } from '../../../src/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/repositories/neighborhoods', () => ({
  listMemberAddresses: vi.fn(async () => [
    { city: 'Belo Horizonte', neighborhood: 'Palmeiras' },
    { city: 'Belo Horizonte', neighborhood: 'Buritis' },
  ]),
}));

describe('members filters modal', () => {
  it('filters the members the general admin flagged as absent', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={NO_MEMBER_FILTERS}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('individual', { ...NO_MEMBER_FILTERS, flag: ['absent'] });
  });

  it('filters by age group', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={NO_MEMBER_FILTERS}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.click(screen.getByRole('button', { name: 'Faixa etária' }));
    await userEvent.click(screen.getByRole('checkbox', { name: 'Jovens (18 a 29)' }));
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('individual', { ...NO_MEMBER_FILTERS, ageGroup: ['youth'] });
  });

  it('picks one gender at a time, with everyone as the default', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={NO_MEMBER_FILTERS}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    screen.getAllByRole('radio', { name: 'Todos' }).forEach((everyone) => expect(everyone).toBeChecked());

    await userEvent.click(screen.getByRole('radio', { name: 'Feminino' }));
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('individual', { ...NO_MEMBER_FILTERS, gender: ['female'] });
  });

  it('switches to couples, leaving out the personal filters', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={{ ...NO_MEMBER_FILTERS, gender: ['female'], status: ['active'] }}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.click(screen.getByRole('radio', { name: 'Casal' }));

    expect(screen.queryByRole('radio', { name: 'Feminino' })).not.toBeInTheDocument();
    expect(screen.getByText('Casais em que pelo menos um dos dois foi sinalizado no perfil.')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('couple', { ...NO_MEMBER_FILTERS, status: ['active'] });
  });

  it('hides the couple toggle from who cannot see families', () => {
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed={false}
        filters={NO_MEMBER_FILTERS}
        onApply={vi.fn()}
      />,
      { role: UserRole.GeneralAdmin },
    );

    expect(screen.queryByRole('radio', { name: 'Casal' })).not.toBeInTheDocument();
  });

  it('clears back to the default, with the active status kept', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={{ ...DEFAULT_MEMBER_FILTERS, flag: ['absent'] }}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.click(screen.getByRole('button', { name: 'Limpar' }));

    expect(onApply).toHaveBeenCalledWith('individual', DEFAULT_MEMBER_FILTERS);
  });

  it('has nothing to clear while the filters are the default', () => {
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={DEFAULT_MEMBER_FILTERS}
        onApply={vi.fn()}
      />,
      { role: UserRole.GeneralAdmin },
    );

    expect(screen.getByRole('button', { name: 'Limpar' })).toBeDisabled();
  });

  it('filters by registration status with the pills', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={NO_MEMBER_FILTERS}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.click(screen.getByRole('radio', { name: 'Pendentes' }));
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('individual', { ...NO_MEMBER_FILTERS, registration: ['pending'] });
  });

  it('filters by neighborhood from the select', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={NO_MEMBER_FILTERS}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.selectOptions(await screen.findByRole('combobox', { name: 'Bairro' }), 'Buritis');
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('individual', {
      ...NO_MEMBER_FILTERS,
      neighborhood: ['belo-horizonte-buritis'],
    });
  });

  it('picks the member status with chips, any number of them', async () => {
    const onApply = vi.fn();
    renderScreen(
      <MembersFiltersModal
        close={vi.fn()}
        grouping="individual"
        couplesAllowed
        filters={NO_MEMBER_FILTERS}
        onApply={onApply}
      />,
      { role: UserRole.GeneralAdmin },
    );

    await userEvent.click(screen.getByRole('button', { name: 'Ativo' }));
    await userEvent.click(screen.getByRole('button', { name: 'Transferido' }));
    expect(screen.getByRole('button', { name: 'Ativo' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar' }));

    expect(onApply).toHaveBeenCalledWith('individual', { ...NO_MEMBER_FILTERS, status: ['active', 'transferred'] });
  });
});
