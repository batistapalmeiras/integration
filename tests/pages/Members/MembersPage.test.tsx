// React
import { Route, Routes, useLocation } from 'react-router-dom';
// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { MembersPage } from '../../../src/features/members/pages/MemberList';
import { MemberRow } from '../../../src/shared/domain/memberRecords';
import { listMemberRows } from '../../../src/shared/repositories/memberRecords';
import { membersPath } from '../../../src/routes/membersPath';
import { AppRoute } from '../../../src/routes/paths';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/memberRecords', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../src/shared/repositories/memberRecords')>()),
  listMemberRows: vi.fn(async () => []),
}));

class StubIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('IntersectionObserver', StubIntersectionObserver);
  vi.stubGlobal('ResizeObserver', StubIntersectionObserver);
});

afterAll(() => {
  vi.unstubAllGlobals();
});

function Where() {
  return <p>{`at:${useLocation().pathname}`}</p>;
}

const renderMembers = (route: string) =>
  renderScreen(
    <>
      <Routes>
        <Route path={`${AppRoute.Members}/*`} element={<MembersPage />} />
      </Routes>
      <Where />
    </>,
    { role: UserRole.GeneralAdmin, route },
  );

describe('members page filters', () => {
  it('has no clear filters button, since the filters sheet already clears them', async () => {
    renderMembers(membersPath({ status: ['active'], flag: ['absent'] }));

    expect(await screen.findByText(/pessoas|pessoa/)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Limpar filtros' })).not.toBeInTheDocument();
  });

  it('shows the members only as cards, with no list and cards switch', async () => {
    renderMembers(membersPath({ status: ['active'] }));

    expect(await screen.findByText(/pessoas|pessoa/)).toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Modo de exibição' })).not.toBeInTheDocument();
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
  });
});

describe('members page default', () => {
  beforeEach(() => window.localStorage.clear());

  it('starts with the active status and the pending registration selected when nothing was saved', async () => {
    renderMembers(AppRoute.Members);

    expect(await screen.findByRole('button', { name: /Filtros \(2\)/ })).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Pendentes' })).toBeChecked();
  });

  it('keeps what was saved, even when it is no filter at all', async () => {
    window.localStorage.setItem('members-list-filters-v2', JSON.stringify({ status: [], registration: [] }));
    renderMembers(AppRoute.Members);

    expect(await screen.findByRole('button', { name: 'Filtros' })).toBeInTheDocument();
  });
});

const row = (id: string, name: string, registrationConfirmed: boolean): MemberRow => ({
  id,
  name,
  phone: null,
  entry_type: null,
  membership_status: 'active',
  photo: null,
  flags: [],
  birthDate: null,
  gender: null,
  maritalStatus: null,
  inSmallGroup: true,
  inMinistry: true,
  registrationConfirmed,
  neighborhood: null,
});

describe('members page pending registrations toggle', () => {
  beforeEach(() => window.localStorage.clear());

  it('starts with who has not confirmed and switches to who already confirmed when turned off', async () => {
    vi.mocked(listMemberRows).mockResolvedValue([row('1', 'Ana', false), row('2', 'Bia', true), row('3', 'Caio', false)]);
    renderMembers(AppRoute.Members);

    expect(await screen.findByText('2 pessoas')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Pendentes' })).toBeChecked();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Pendentes' }));

    expect(await screen.findByText('1 pessoa')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Pendentes' })).not.toBeChecked();
    expect(screen.getByText('at:/membros/ativo/confirmados')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('checkbox', { name: 'Pendentes' }));

    expect(await screen.findByText('2 pessoas')).toBeInTheDocument();
    expect(screen.getByText('at:/membros/ativo/pendentes')).toBeInTheDocument();
  });
});
