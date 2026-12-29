// React
import { MouseEvent } from 'react';
// Libs
import { X } from 'lucide-react';
// Local
import { useMenuDrawer } from '../hooks/useMenuDrawer';
import { NAV_LINKS } from '../model/constants';
import { SiteSection } from '../model/enums';
import { CloseButton, Overlay, Panel } from '../styles/MenuDrawer';

interface IMenuDrawerProps {
  close: () => void;
  goTo: (section: SiteSection) => (event: MouseEvent) => void;
}

export function MenuDrawer({ close, goTo }: IMenuDrawerProps) {
  useMenuDrawer(close);

  return (
    <Overlay onClick={close}>
      <Panel role="dialog" aria-modal="true" aria-label="Menu" onClick={(event: MouseEvent) => event.stopPropagation()}>
        <CloseButton type="button" aria-label="Fechar" onClick={close} autoFocus>
          <X size={24} aria-hidden="true" />
        </CloseButton>
        {NAV_LINKS.map(({ section, label }) => (
          <a key={section} href={`#${section}`} onClick={goTo(section)}>
            {label}
          </a>
        ))}
      </Panel>
    </Overlay>
  );
}
