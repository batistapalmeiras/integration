// React
import { MouseEvent, useCallback, useState } from 'react';
// Libs
import { Menu } from 'lucide-react';
// Local
import { useWindowScrolled } from '../../../shared/lib/useScrolled';
import logo from '../../../assets/palmeiras-horizontal-verde.png';
import { useSectionScroll } from '../hooks/useSectionScroll';
import { NAV_LINKS } from '../model/constants';
import { SiteSection } from '../model/enums';
import { Bar, Header, MenuButton, Nav } from '../styles/SiteHeader';
import { MenuDrawer } from './MenuDrawer';

export function SiteHeader() {
  const scrollTo = useSectionScroll();
  const scrolled = useWindowScrolled();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  const goTo = (section: SiteSection) => (event: MouseEvent) => {
    close();
    scrollTo(section)(event);
  };

  return (
    <Header $scrolled={scrolled}>
      <Bar>
        <img src={logo} alt="Igreja Batista Palmeiras" />
        <MenuButton type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={24} aria-hidden="true" />
        </MenuButton>
        <Nav aria-label="Seções">
          {NAV_LINKS.map(({ section, label }) => (
            <a key={section} href={`#${section}`} onClick={scrollTo(section)}>
              {label}
            </a>
          ))}
        </Nav>
      </Bar>
      {open && <MenuDrawer close={close} goTo={goTo} />}
    </Header>
  );
}
