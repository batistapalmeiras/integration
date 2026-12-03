// Libs
import { screen } from '@testing-library/react';
import { Button } from 'bp-kit';
// Local
import { renderScreen } from '../support/render';

describe('Button', () => {
  it('shows the content and stays enabled while idle', () => {
    renderScreen(<Button>Salvar</Button>);

    const button = screen.getByRole('button', { name: 'Salvar' });
    expect(button).toBeEnabled();
    expect(button).not.toHaveAttribute('aria-busy');
  });

  it('swaps the content for the saving text and blocks clicks while loading', () => {
    renderScreen(<Button loading>Salvar</Button>);

    const button = screen.getByRole('button', { name: 'Salvando...' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('uses the given loading text', () => {
    renderScreen(
      <Button loading loadingText="Enviando...">
        Enviar
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Enviando...' })).toBeDisabled();
  });

  it('keeps its own disabled state when not loading', () => {
    renderScreen(<Button disabled>Salvar</Button>);

    expect(screen.getByRole('button', { name: 'Salvar' })).toBeDisabled();
  });
});
