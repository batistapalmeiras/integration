// Libs
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { RegistrationConfirmation } from '../../../src/features/members/components/MemberProfile/components/RegistrationConfirmation';
import { setRegistrationConfirmed } from '../../../src/shared/repositories/memberRecords';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/memberRecords', () => ({
  setRegistrationConfirmed: vi.fn().mockResolvedValue(undefined),
}));

describe('registration confirmation', () => {
  beforeEach(() => {
    vi.mocked(setRegistrationConfirmed).mockClear();
  });

  it('confirms the registration of a member who is not confirmed yet', async () => {
    renderScreen(<RegistrationConfirmation personId="p1" confirmedAt={null} />);
    await userEvent.click(screen.getByRole('button', { name: 'Confirmar cadastro' }));
    await waitFor(() => expect(setRegistrationConfirmed).toHaveBeenCalledWith('p1', true));
  });

  it('shows the date when confirmed and lets the pastor undo it', async () => {
    renderScreen(<RegistrationConfirmation personId="p1" confirmedAt="2026-12-02T15:00:00Z" />);
    expect(screen.getByText('Cadastro confirmado')).toHaveAttribute('title', 'Confirmado em 02/12/2026');
    expect(screen.queryByRole('button', { name: 'Confirmar cadastro' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Desfazer' }));
    await waitFor(() => expect(setRegistrationConfirmed).toHaveBeenCalledWith('p1', false));
  });
});
