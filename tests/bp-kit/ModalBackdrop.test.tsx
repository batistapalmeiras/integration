// Libs
import { fireEvent, screen } from '@testing-library/react';
import { Modal } from 'bp-kit';
// Local
import { renderScreen } from '../support/render';

describe('Modal backdrop', () => {
  it('closes when the press and the release happen on the backdrop', () => {
    const close = vi.fn();
    renderScreen(
      <Modal close={close}>
        <p>Conteúdo</p>
      </Modal>,
    );
    const backdrop = screen.getByRole('dialog').parentElement as HTMLElement;

    fireEvent.mouseDown(backdrop);
    fireEvent.click(backdrop);

    expect(close).toHaveBeenCalledTimes(1);
  });

  it('stays open when the press started inside, as when selecting text and releasing outside', () => {
    const close = vi.fn();
    renderScreen(
      <Modal close={close}>
        <p>Conteúdo</p>
      </Modal>,
    );
    const backdrop = screen.getByRole('dialog').parentElement as HTMLElement;

    fireEvent.mouseDown(screen.getByText('Conteúdo'));
    fireEvent.click(backdrop);

    expect(close).not.toHaveBeenCalled();
  });
});
