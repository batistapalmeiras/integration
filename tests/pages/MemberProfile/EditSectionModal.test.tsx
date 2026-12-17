// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { MemberFlag } from '../../../src/shared/domain/memberFlags';
import { MemberRecord } from '../../../src/shared/domain/memberRecords';
import { MEMBER_RECORD_SECTIONS, saveAddress, saveRecord } from '../../../src/features/memberRecord';
import { EditSectionModal } from '../../../src/features/members/components/MemberProfile/components/EditSectionModal';
import {
  addMemberFlags,
  filterActiveMembers,
  listMemberFlags,
  removeMemberFlags,
  saveMemberFlags,
} from '../../../src/shared/repositories/memberFlags';
import { UserRole } from '../../../src/shared/types/enums';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/features/memberRecord', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../../src/features/memberRecord')>()),
  saveRecord: vi.fn().mockResolvedValue(undefined),
  saveAddress: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('../../../src/shared/repositories/memberFlags', () => ({
  addMemberFlags: vi.fn().mockResolvedValue(undefined),
  filterActiveMembers: vi.fn().mockResolvedValue([]),
  listMemberFlags: vi.fn().mockResolvedValue([]),
  removeMemberFlags: vi.fn().mockResolvedValue(undefined),
  saveMemberFlags: vi.fn().mockResolvedValue(undefined),
}));

const record: MemberRecord = {
  name: 'Ana',
  phone: '',
  email: '',
  membershipStatus: 'active',
  birthDate: '',
  gender: '',
  maritalStatus: '',
  profession: '',
  addressZip: '',
  addressStreet: '',
  addressNumber: '',
  addressComplement: '',
  addressNeighborhood: '',
  addressCity: '',
  addressState: '',
  addressReference: '',
  cpf: '',
  baptismChurch: '',
  entryType: '',
  originChurch: '',
  councilId: '',
};

const membership = MEMBER_RECORD_SECTIONS.find((section) => section.id === 'membership')!;

const renderModal = (
  flags: MemberFlag[] = [],
  spouse: { id: string; name: string } | null = null,
  childRelatives: { id: string; name: string }[] = [],
) => {
  const close = vi.fn();
  renderScreen(
    <EditSectionModal
      personId="p1"
      record={record}
      section={membership}
      optionalPhone={false}
      flags={flags}
      spouse={spouse}
      childRelatives={childRelatives}
      close={close}
    />,
    { role: UserRole.GeneralAdmin },
  );
  return close;
};

describe('edit section modal', () => {
  afterEach(() => vi.clearAllMocks());

  it('flags an active member as absent without touching the record', async () => {
    const close = renderModal();

    expect(screen.getByRole('region', { name: 'Sinalizações' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Salvar' })).toBeDisabled();
    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(saveMemberFlags).toHaveBeenCalledWith('p1', [], ['absent']);
    expect(saveRecord).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });

  it('drops the flag when the member is no longer active', async () => {
    renderModal(['absent']);

    expect(screen.getByRole('checkbox', { name: /Membro ausente/ })).toBeChecked();
    await userEvent.selectOptions(screen.getByRole('combobox'), 'removed');

    expect(screen.queryByRole('checkbox', { name: /Membro ausente/ })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(saveRecord).toHaveBeenCalled();
    expect(saveMemberFlags).toHaveBeenCalledWith('p1', ['absent'], []);
  });

  it('offers to flag the spouse too, and flags only when the general admin says yes', async () => {
    const close = renderModal([], { id: 'p2', name: 'Bruno Lima' });

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(screen.getByText('Marcar também como membro ausente?')).toBeInTheDocument();
    expect(screen.getByText('Bruno Lima')).toBeInTheDocument();
    expect(close).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Sim, marcar Bruno' }));

    expect(addMemberFlags).toHaveBeenCalledWith('p2', ['absent']);
    expect(close).toHaveBeenCalled();
  });

  it('does not ask about the spouse on removal when the spouse is not flagged', async () => {
    const close = renderModal(['absent'], { id: 'p2', name: 'Bruno Lima' });

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(saveMemberFlags).toHaveBeenCalledWith('p1', ['absent'], []);
    expect(addMemberFlags).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });

  it('offers to unflag the spouse when both were flagged', async () => {
    vi.mocked(listMemberFlags).mockResolvedValueOnce(['absent']);
    const close = renderModal(['absent'], { id: 'p2', name: 'Bruno Lima' });

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(screen.getByText('Também está como membro ausente. Desmarcar?')).toBeInTheDocument();
    expect(screen.getByText('Bruno Lima')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Sim, desmarcar Bruno' }));

    expect(removeMemberFlags).toHaveBeenCalledWith('p2', ['absent']);
    expect(close).toHaveBeenCalled();
  });
});

describe('flag the children too', () => {
  const kids = [
    { id: 'c1', name: 'Pedro Lima' },
    { id: 'c2', name: 'Lia Lima' },
    { id: 'c3', name: 'Caio Lima' },
  ];

  afterEach(() => vi.clearAllMocks());

  it('lists the spouse and the active children, and flags only the ones left checked', async () => {
    vi.mocked(filterActiveMembers).mockResolvedValueOnce(['c1', 'c2']);
    const close = renderModal([], { id: 'p2', name: 'Bruno Lima' }, kids);

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(screen.getByText('Marcar também como membro ausente?')).toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Bruno Lima' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Pedro Lima' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Lia Lima' })).toBeChecked();
    expect(screen.queryByRole('checkbox', { name: 'Caio Lima' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('checkbox', { name: 'Lia Lima' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sim, marcar' }));

    expect(addMemberFlags).toHaveBeenCalledWith('p2', ['absent']);
    expect(addMemberFlags).toHaveBeenCalledWith('c1', ['absent']);
    expect(addMemberFlags).not.toHaveBeenCalledWith('c2', ['absent']);
    expect(close).toHaveBeenCalled();
  });

  it('offers a single active child without a spouse as a plain question', async () => {
    vi.mocked(filterActiveMembers).mockResolvedValueOnce(['c1']);
    renderModal([], null, kids);

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Sim, marcar Pedro' }));

    expect(addMemberFlags).toHaveBeenCalledWith('c1', ['absent']);
  });

  it('offers to unflag only the relatives who are flagged', async () => {
    vi.mocked(filterActiveMembers).mockResolvedValueOnce(['c1', 'c2']);
    vi.mocked(listMemberFlags).mockImplementation(async (id) => (id === 'c1' || id === 'p2' ? ['absent'] : []));
    const close = renderModal(['absent'], { id: 'p2', name: 'Bruno Lima' }, kids);

    await userEvent.click(screen.getByRole('checkbox', { name: /Membro ausente/ }));
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(screen.getByText('Também estão como membro ausente. Desmarcar?')).toBeInTheDocument();
    expect(screen.queryByRole('checkbox', { name: 'Lia Lima' })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Sim, desmarcar' }));

    expect(removeMemberFlags).toHaveBeenCalledWith('p2', ['absent']);
    expect(removeMemberFlags).toHaveBeenCalledWith('c1', ['absent']);
    expect(close).toHaveBeenCalled();
    vi.mocked(listMemberFlags).mockReset().mockResolvedValue([]);
  });
});

describe('edit the personal data and the address', () => {
  const sectionOf = (id: string) => MEMBER_RECORD_SECTIONS.find((section) => section.id === id)!;

  const renderSection = (id: string) =>
    renderScreen(
      <EditSectionModal personId="p1" record={record} section={sectionOf(id)} optionalPhone={false} close={vi.fn()} />,
      { role: UserRole.GeneralAdmin },
    );

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('masks the CPF as it is typed', async () => {
    renderSection('personal');

    await userEvent.type(screen.getByPlaceholderText('000.000.000-00'), '52998224725');

    expect(screen.getByPlaceholderText('000.000.000-00')).toHaveValue('529.982.247-25');
  });

  it('fills the rest of the address when the zip is typed', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        json: () =>
          Promise.resolve({
            logradouro: 'Rua Júlio de Castilho',
            bairro: 'Cinquentenário',
            localidade: 'Belo Horizonte',
            uf: 'MG',
          }),
      }),
    );
    renderSection('address');

    await userEvent.type(screen.getByPlaceholderText('00000-000'), '30570080');

    await vi.waitFor(() => expect(screen.getByDisplayValue('Rua Júlio de Castilho')).toBeInTheDocument());
    expect(screen.getByDisplayValue('Cinquentenário')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Belo Horizonte')).toBeInTheDocument();
    expect(screen.getByDisplayValue('MG')).toBeInTheDocument();
  });
});

describe('edit the address of a member with a spouse', () => {
  const address = MEMBER_RECORD_SECTIONS.find((section) => section.id === 'address')!;

  const renderAddress = () => {
    const close = vi.fn();
    renderScreen(
      <EditSectionModal
        personId="p1"
        record={record}
        section={address}
        optionalPhone={false}
        spouse={{ id: 'p2', name: 'Bruno Lima' }}
        close={close}
      />,
      { role: UserRole.GeneralAdmin },
    );
    return close;
  };

  afterEach(() => vi.clearAllMocks());

  it('asks to update the spouse too and copies the address only when the general admin says yes', async () => {
    const close = renderAddress();

    await userEvent.type(screen.getByPlaceholderText('MG'), 'SP');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));

    expect(saveRecord).toHaveBeenCalled();
    expect(screen.getByText('Atualizar o endereço também?')).toBeInTheDocument();
    expect(screen.getByText('Bruno Lima')).toBeInTheDocument();
    expect(close).not.toHaveBeenCalled();

    await userEvent.click(screen.getByRole('button', { name: 'Sim, atualizar Bruno' }));

    expect(saveAddress).toHaveBeenCalledWith('p2', expect.objectContaining({ addressState: 'SP' }));
    expect(close).toHaveBeenCalled();
  });

  it('leaves the spouse as is when the answer is no', async () => {
    const close = renderAddress();

    await userEvent.type(screen.getByPlaceholderText('MG'), 'SP');
    await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));
    await userEvent.click(screen.getByRole('button', { name: 'Não' }));

    expect(saveAddress).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalled();
  });
});
