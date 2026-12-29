// Libs
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
// Local
import { LandingPage } from '../../../src/features/landing';
import { contactMailUrl } from '../../../src/features/landing/model/contactMail';
import { AppRoute } from '../../../src/routes/paths';
import { PUBLIC_ROUTES } from '../../../src/routes/table';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/channelVideos', () => ({
  listChannelVideos: async () => [
    { id: 'abc123def45', title: 'Mensagem mais nova', description: 'Culto ao vivo', duration: '' },
  ],
}));

describe('landing page', () => {
  it('is reachable without signing in', () => {
    expect(PUBLIC_ROUTES.map(({ path }) => path)).toContain(AppRoute.Site);
  });

  it('shows the sections of the church site', () => {
    renderScreen(<LandingPage />);

    for (const name of ['Nossa História', 'Pequenos Grupos', 'Mensagens', 'Contribua', 'Fale com a gente']) {
      expect(screen.getByRole('heading', { name })).toBeInTheDocument();
    }
  });

  it('shows the latest videos of the channel', async () => {
    renderScreen(<LandingPage />);

    expect(await screen.findByRole('link', { name: /Mensagem mais nova/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=abc123def45',
    );
  });

  it('opens the side menu and closes it after choosing a section', async () => {
    const user = userEvent.setup();
    Element.prototype.scrollIntoView = vi.fn();
    renderScreen(<LandingPage />);
    await user.click(screen.getByLabelText('Menu', { selector: 'button' }));
    await user.click(within(screen.getByRole('dialog', { name: 'Menu' })).getByRole('link', { name: 'Contribua' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('copies the PIX key', async () => {
    const user = userEvent.setup();
    renderScreen(<LandingPage />);
    await user.click(screen.getByRole('button', { name: 'Copiar chave PIX' }));

    expect(await navigator.clipboard.readText()).toBe('16886715000123');
    expect(screen.getByRole('button', { name: 'Chave copiada' })).toBeInTheDocument();
  });

  it('asks for name and message before writing the e-mail', async () => {
    const user = userEvent.setup();
    renderScreen(<LandingPage />);
    await user.click(screen.getByRole('button', { name: 'Enviar!' }));

    expect(await screen.findByText('Informe seu nome')).toBeInTheDocument();
    expect(screen.getByText('Escreva sua mensagem')).toBeInTheDocument();
  });

  it('writes the e-mail to the church with the contact details', () => {
    const url = contactMailUrl({ name: 'Ana', email: 'ana@example.com', phone: '', message: 'Olá' });

    expect(url.startsWith('mailto:contato@ibcpalmeiras.com.br?subject=')).toBe(true);
    expect(decodeURIComponent(url)).toContain('body=Olá\n\nAna\nana@example.com');
  });
});
