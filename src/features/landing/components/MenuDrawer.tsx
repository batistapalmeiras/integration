// React
import { MouseEvent } from 'react';
// Libs
import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
// Local
import { useMenuDrawer } from '../hooks/useMenuDrawer';
import { NAV_LINKS } from '../model/constants';
import { CloseButton, Overlay, Panel } from '../styles/MenuDrawer';

interface IMenuDrawerProps {
  close: () => void;
}

export function MenuDrawer({ close }: IMenuDrawerProps) {
  useMenuDrawer(close);

  return (
    <Overlay onClick={close}>
      <Panel role="dialog" aria-modal="true" aria-label="Menu" onClick={(event: MouseEvent) => event.stopPropagation()}>
        <CloseButton type="button" aria-label="Fechar" onClick={close} autoFocus>
          <X size={24} aria-hidden="true" />
        </CloseButton>
        {NAV_LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} end onClick={close}>
            {label}
          </NavLink>
        ))}
      </Panel>
    </Overlay>
  );
}
