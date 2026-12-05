// React
import { ReactNode, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// Libs
import { useMediaQuery } from 'bp-kit';
import { ChevronLeft, LucideIcon } from 'lucide-react';
// Components
import { useWindowScrolled } from '../../lib/useScrolled';
import { useFlowPath } from '../Layout/flow';
import { SideNav, SideNavAreaLabel, SideNavLink, SIDEMENU_MEDIA } from '../Layout/styles';
// Local
import { HeaderActionSlotContext } from './headerAction';
import {
  BackButton,
  Content,
  Header,
  HeaderActionSlot,
  Page,
  SectionMenu,
  SectionSwitcher,
  SwitcherLink,
} from './styles';

export interface SectionItem {
  label: string;
  path: string;
  icon: LucideIcon;
}

interface ISectionShellProps {
  title?: string;
  items?: SectionItem[];
  switcher?: boolean;
  wide?: boolean;
  children: ReactNode;
}

export function SectionShell({ title = '', items = [], switcher = false, wide = false, children }: ISectionShellProps) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const flowPath = useFlowPath();
  const desktop = useMediaQuery(SIDEMENU_MEDIA);
  const scrolled = useWindowScrolled();
  const [actionSlot, setActionSlot] = useState<HTMLElement | null>(null);

  return (
    <HeaderActionSlotContext.Provider value={actionSlot}>
      <Page>
        <Header $scrolled={scrolled}>
          <BackButton type="button" onClick={() => navigate(flowPath())}>
            <ChevronLeft size={20} />
            Voltar
          </BackButton>
          <HeaderActionSlot ref={setActionSlot} />
        </Header>
        {items.length === 0 ? (
          <Content $menu={false} $wide={wide}>
            {children}
          </Content>
        ) : desktop ? (
          <>
            <SectionMenu>
              <SideNav aria-label={title}>
                <SideNavAreaLabel as="h1">{title}</SideNavAreaLabel>
                {items.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <SideNavLink
                      key={item.path}
                      to={item.path}
                      replace
                      $active={active}
                      aria-current={active ? 'page' : undefined}
                    >
                      <item.icon size={18} />
                      {item.label}
                    </SideNavLink>
                  );
                })}
              </SideNav>
            </SectionMenu>
            <Content $menu>{children}</Content>
          </>
        ) : (
          <>
            <Content $menu>
              {switcher && items.length > 1 && (
                <SectionSwitcher aria-label={title}>
                  {items.map((item) => {
                    const active = pathname === item.path;
                    return (
                      <SwitcherLink
                        key={item.path}
                        to={item.path}
                        replace
                        $active={active}
                        aria-current={active ? 'page' : undefined}
                      >
                        <item.icon size={16} />
                        {item.label}
                      </SwitcherLink>
                    );
                  })}
                </SectionSwitcher>
              )}
              {children}
            </Content>
          </>
        )}
      </Page>
    </HeaderActionSlotContext.Provider>
  );
}
