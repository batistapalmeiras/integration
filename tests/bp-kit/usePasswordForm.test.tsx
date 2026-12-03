// Libs
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PasswordFields, usePasswordForm } from 'bp-kit';
// Local
import { renderScreen } from '../support/render';

function PasswordForm({ onUpdated }: { onUpdated: () => Promise<string | void> | string | void }) {
  const { control, submit } = usePasswordForm(onUpdated);
  return (
    <form onSubmit={submit}>
      <PasswordFields control={control} />
      <button type="submit">Salvar</button>
    </form>
  );
}

async function fillAndSubmit() {
  const user = userEvent.setup();
  await user.type(screen.getByPlaceholderText('Mínimo 6 caracteres'), 'segredo123');
  await user.type(screen.getByPlaceholderText('Repita a nova senha'), 'segredo123');
  await user.click(screen.getByRole('button', { name: 'Salvar' }));
}

describe('usePasswordForm', () => {
  it('updates the password, runs the follow-up and clears the fields', async () => {
    const updatePassword = vi.fn(async () => null);
    const onUpdated = vi.fn();
    renderScreen(<PasswordForm onUpdated={onUpdated} />, { auth: { updatePassword } });

    await fillAndSubmit();

    await waitFor(() => expect(onUpdated).toHaveBeenCalledTimes(1));
    expect(updatePassword).toHaveBeenCalledWith('segredo123');
    expect(screen.getByPlaceholderText('Mínimo 6 caracteres')).toHaveValue('');
  });

  it('shows the update error and skips the follow-up', async () => {
    const onUpdated = vi.fn();
    renderScreen(<PasswordForm onUpdated={onUpdated} />, {
      auth: { updatePassword: async () => 'A nova senha deve ser diferente da atual.' },
    });

    await fillAndSubmit();

    expect(await screen.findByText('A nova senha deve ser diferente da atual.')).toBeInTheDocument();
    expect(onUpdated).not.toHaveBeenCalled();
  });

  it('shows the message returned by the follow-up', async () => {
    renderScreen(<PasswordForm onUpdated={async () => 'Senha alterada, mas não foi possível concluir.'} />);

    await fillAndSubmit();

    expect(await screen.findByText('Senha alterada, mas não foi possível concluir.')).toBeInTheDocument();
  });
});
