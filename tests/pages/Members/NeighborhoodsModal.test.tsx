// Libs
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { NeighborhoodsModal } from '../../../src/pages/Members/components/NeighborhoodsModal';
import { listMemberAddresses } from '../../../src/repositories/neighborhoods';
import { UserRole } from '../../../src/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/repositories/neighborhoods', () => ({
  listMemberAddresses: vi.fn(),
}));

const address = (city: string | null, neighborhood: string | null) => ({ city, neighborhood });

const renderModal = (onSelect = vi.fn(), selectedKey?: string) =>
  renderScreen(<NeighborhoodsModal close={() => {}} selectedKey={selectedKey} onSelect={onSelect} />, {
    role: UserRole.GeneralAdmin,
  });

describe('neighborhoods modal', () => {
  it('ranks the neighborhoods with the share of the members that have one', async () => {
    vi.mocked(listMemberAddresses).mockResolvedValue([
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Buritis'),
      address('Contagem', 'Cabral'),
      address(null, null),
    ]);
    renderModal();

    const rows = within(await screen.findByRole('list', { name: 'Bairros' })).getAllByRole('listitem');

    expect(rows).toHaveLength(3);
    expect(within(rows[0]).getByText('Palmeiras')).toBeInTheDocument();
    expect(within(rows[0]).getByText('60,0%')).toBeInTheDocument();
    expect(within(rows[0]).getByText('Belo Horizonte')).toBeInTheDocument();
    expect(within(rows[0]).getByText('3 membros')).toBeInTheDocument();
    expect(within(rows[1]).getByText('20,0%')).toBeInTheDocument();
    expect(within(rows[2]).getByText('Contagem')).toBeInTheDocument();
    expect(within(rows[2]).getByText('1 membro')).toBeInTheDocument();
    expect(screen.getByText('3 bairros')).toBeInTheDocument();
    expect(screen.getByText('1 sem bairro')).toBeInTheDocument();
  });

  it('says so when no member has a neighborhood', async () => {
    vi.mocked(listMemberAddresses).mockResolvedValue([address(null, null)]);
    renderModal();

    expect(await screen.findByText('Nenhum bairro cadastrado')).toBeInTheDocument();
  });

  it('filters by the neighborhood that was clicked and clears it when clicked again', async () => {
    vi.mocked(listMemberAddresses).mockResolvedValue([
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Buritis'),
    ]);
    const onSelect = vi.fn();
    renderModal(onSelect, 'belo-horizonte-buritis');

    await userEvent.click(await screen.findByRole('button', { name: /Palmeiras/ }));
    expect(onSelect).toHaveBeenLastCalledWith('belo-horizonte-palmeiras');

    await userEvent.click(screen.getByRole('button', { name: /Buritis/ }));
    expect(onSelect).toHaveBeenLastCalledWith(undefined);
  });
});
