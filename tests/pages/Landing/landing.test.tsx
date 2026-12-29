// Libs
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
// Local
import { LandingPage } from '../../../src/features/landing';
import { contactMailUrl } from '../../../src/features/landing/model/contactMail';
import { AppRoute, SitePage, sitePath } from '../../../src/routes/paths';
import { PUBLIC_ROUTES } from '../../../src/routes/table';
import { renderScreen } from '../../support/render';

vi.mock('../../../src/shared/repositories/channelVideos', () => ({
  listChannelVideos: async () => [
    { id: 'abc123def45', title: 'Mensagem mais nova', description: 'Culto ao vivo', duration: '' },
  ],
}));

const renderSite = (route = sitePath()) =>
  renderScreen(
    <Routes>
      <Route path={`${AppRoute.Site}/*`} element={<LandingPage />} />
    </Routes>,
    { route },
  );

describe('church site', () => {
  it('is reachable without signing in', () => {
    expect(PUBLIC_ROUTES.map(({ path }) => path)).toContain(`${AppRoute.Site}/*`);
  });

  it.each([
    [undefined, 'Fale com a gente'],
    [SitePage.About, 'Nossa História'],
    [SitePage.Participate, 'Pequenos Grupos'],
    [SitePage.Messages, 'Mensagens'],
    [SitePage.Contribute, 'Contribua'],
  ])('shows the page %s of the church site', (page, name) => {
    renderSite(sitePath(page));

    expect(screen.getByRole('heading', { name })).toBeInTheDocument();
  });

  it('changes pages from the navigation bar', async () => {
    const user = userEvent.setup();
    renderSite();
    await user.click(within(screen.getByRole('navigation', { name: 'Páginas' })).getByRole('link', { name: 'Conheça' }));

    expect(screen.getByRole('heading', { name: 'Nossa História' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Fale com a gente' })).not.toBeInTheDocument();
  });

  it('jumps to a block of another page from the footer', async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    renderSite();
    await user.click(screen.getByRole('link', { name: 'Palmeiras Kids' }));

    expect(screen.getByRole('heading', { name: 'Palmeiras Kids' })).toBeInTheDocument();
    expect(scrollIntoView).toHaveBeenCalled();
  });

  it('shows the latest videos of the channel', async () => {
    renderSite(sitePath(SitePage.Messages));

    expect(await screen.findByRole('link', { name: /Mensagem mais nova/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=abc123def45',
    );
  });

  it('opens the side menu and closes it after choosing a page', async () => {
    const user = userEvent.setup();
    renderSite();
    await user.click(screen.getByLabelText('Menu', { selector: 'button' }));
    await user.click(within(screen.getByRole('dialog', { name: 'Menu' })).getByRole('link', { name: 'Contribua' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Contribua' })).toBeInTheDocument();
  });

  it('copies the PIX key', async () => {
    const user = userEvent.setup();
    renderSite(sitePath(SitePage.Contribute));
    await user.click(screen.getByRole('button', { name: 'Copiar chave PIX' }));

    expect(await navigator.clipboard.readText()).toBe('16886715000123');
    expect(screen.getByRole('button', { name: 'Chave copiada' })).toBeInTheDocument();
  });

  it('asks for name and message before writing the e-mail', async () => {
    const user = userEvent.setup();
    renderSite();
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
