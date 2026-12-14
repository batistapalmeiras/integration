// Libs
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { ConfirmDialog } from '../../src/shared/components/ConfirmDialog';
import { renderScreen } from '../support/render';

function renderDialog(props: Partial<Parameters<typeof ConfirmDialog>[0]> = {}) {
  const handlers = { onConfirm: vi.fn(), onClose: vi.fn(), onBack: undefined as (() => void) | undefined };
  renderScreen(
    <ConfirmDialog
      title="Remover foto?"
      message="A foto será apagada."
      confirmLabel="Remover foto"
      {...handlers}
      {...props}
    />,
  );
  return handlers;
}

describe('ConfirmDialog', () => {
  it('confirms with the danger button', async () => {
    const { onConfirm } = renderDialog();

    expect(screen.getByText('A foto será apagada.')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Remover foto' }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('closes on Voltar when there is no previous step', async () => {
    const { onClose } = renderDialog();

    await userEvent.click(screen.getByRole('button', { name: 'Voltar' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('returns to the previous step on Voltar when there is one', async () => {
    const onBack = vi.fn();
    const onClose = vi.fn();
    renderDialog({ onBack, onClose });

    await userEvent.click(screen.getByRole('button', { name: 'Voltar' }));

    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onClose).not.toHaveBeenCalled();
  });

  it('blocks both buttons while the action runs', () => {
    renderDialog({ loading: true, loadingText: 'Removendo...' });

    expect(screen.getByRole('button', { name: 'Removendo...' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Voltar' })).toBeDisabled();
  });
});
