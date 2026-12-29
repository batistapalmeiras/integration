// React
import { useCallback, useState } from 'react';
// Libs
import { Menu } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
// Local
import { sitePath } from '../../../routes/paths';
import { useWindowScrolled } from '../../../shared/lib/useScrolled';
import logo from '../../../assets/palmeiras-horizontal-verde.png';
import { NAV_LINKS } from '../model/constants';
import { Bar, Header, MenuButton, Nav } from '../styles/SiteHeader';
import { MenuDrawer } from './MenuDrawer';

export function SiteHeader() {
  const scrolled = useWindowScrolled();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <Header $scrolled={scrolled}>
      <Bar>
        <Link to={sitePath()}>
          <img src={logo} alt="Igreja Batista Palmeiras" />
        </Link>
        <MenuButton type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={24} aria-hidden="true" />
        </MenuButton>
        <Nav aria-label="Páginas">
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end>
              {label}
            </NavLink>
          ))}
        </Nav>
      </Bar>
      {open && <MenuDrawer close={close} />}
    </Header>
  );
}
