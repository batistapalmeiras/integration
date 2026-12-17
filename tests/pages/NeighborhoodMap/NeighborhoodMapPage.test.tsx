// React
import { Route, Routes, useLocation } from 'react-router-dom';
// Libs
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { NeighborhoodMapPage } from '../../../src/features/members/pages/NeighborhoodMap';
import { membersPath } from '../../../src/routes/membersPath';
import { listMemberAddresses } from '../../../src/shared/repositories/neighborhoods';
import { AppRoute } from '../../../src/routes/paths';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

const googleMaps = vi.hoisted(() => ({ key: undefined as string | undefined }));

vi.mock('../../../src/shared/lib/googleMaps', () => ({
  get GOOGLE_MAPS_API_KEY() {
    return googleMaps.key;
  },
  loadGoogleMaps: vi.fn(() => new Promise(() => undefined)),
}));

vi.mock('../../../src/shared/repositories/neighborhoods', () => ({
  listMemberAddresses: vi.fn(),
}));

const address = (city: string | null, neighborhood: string | null) => ({ city, neighborhood });

function Where() {
  return <p>{`at:${useLocation().pathname}`}</p>;
}

const renderMap = () =>
  renderScreen(
    <>
      <Routes>
        <Route path={AppRoute.NeighborhoodMap} element={<NeighborhoodMapPage />} />
      </Routes>
      <Where />
    </>,
    { role: UserRole.GeneralAdmin, route: AppRoute.NeighborhoodMap },
  );

describe('neighborhood map page', () => {
  beforeEach(() => {
    googleMaps.key = undefined;
  });

  it('still ranks the neighborhoods while the Google Maps key is not configured', async () => {
    vi.mocked(listMemberAddresses).mockResolvedValue([
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Buritis'),
    ]);
    renderMap();

    expect(await screen.findByText(/falta configurar a chave do Google Maps/)).toBeInTheDocument();
    expect(screen.getByText('66,7%')).toBeInTheDocument();
  });

  it('offers the members of the neighborhood that was chosen', async () => {
    vi.mocked(listMemberAddresses).mockResolvedValue([
      address('Belo Horizonte', 'Palmeiras'),
      address('Belo Horizonte', 'Buritis'),
    ]);
    renderMap();

    await userEvent.click(await screen.findByRole('button', { name: /Buritis/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Ver membros de Buritis' }));

    expect(
      screen.getByText(`at:${membersPath({ status: ['active'], neighborhood: ['belo-horizonte-buritis'] })}`),
    ).toBeInTheDocument();
  });

  it('fills the screen with the map and a bairros sheet that opens upwards on phone and tablet', async () => {
    googleMaps.key = 'test-key';
    Element.prototype.scrollIntoView = vi.fn();
    const desktopMatchMedia = window.matchMedia;
    window.matchMedia = (query: string) => ({ ...desktopMatchMedia(query), matches: query.includes('max-width') });
    try {
      vi.mocked(listMemberAddresses).mockResolvedValue([
        address('Belo Horizonte', 'Palmeiras'),
        address('Belo Horizonte', 'Buritis'),
      ]);
      renderMap();

      await userEvent.click(await screen.findByRole('button', { name: '2 bairros' }));
      expect(screen.getByRole('button', { name: 'Voltar' })).toBeInTheDocument();
      const list = screen.getByRole('region', { name: 'Belo Horizonte' });
      expect(within(list).getAllByRole('listitem')).toHaveLength(2);

      await userEvent.click(within(list).getByRole('button', { name: /Buritis/ }));
      await userEvent.click(screen.getByRole('button', { name: 'Ver membros de Buritis' }));

      expect(
        screen.getByText(`at:${membersPath({ status: ['active'], neighborhood: ['belo-horizonte-buritis'] })}`),
      ).toBeInTheDocument();
    } finally {
      window.matchMedia = desktopMatchMedia;
    }
  });
});
