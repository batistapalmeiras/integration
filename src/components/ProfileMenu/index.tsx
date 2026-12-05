// React
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { BottomSheet, Button, firstNameOf, Typography, useAuthCtx, useMediaQuery } from 'bp-kit';
import { LogOut } from 'lucide-react';
// Components
import { Avatar } from '../Avatar';
import { SectionItem } from '../SectionShell';
import { SIDEMENU_MEDIA } from '../Layout/styles';
// Local
import { profileSections } from '../../features/access/profileSections';
import { useLogout } from '../../features/access/useLogout';
import { useUserPhotoUrl } from '../../features/access/useUserPhotoUrl';
import { usePresence } from '../../lib/usePresence';
import { ROLE_LABELS, UserRole } from '../../types/enums';
import {
  Divider,
  Identity,
  IdentityText,
  Item,
  LogoutAction,
  SheetActions,
  Name,
  POPOVER_EXIT_MS,
  Popover,
  Role,
  Trigger,
  TriggerName,
  Wrap,
} from './styles';

interface SummaryProps {
  name: string;
  photoUrl: string | null;
  roleLabel: string;
  sections: SectionItem[];
  onOpen: (path: string) => void;
  onLogout?: () => void;
}

function ProfileSummary({ name, photoUrl, roleLabel, sections, onOpen, onLogout }: SummaryProps) {
  return (
    <>
      <Identity>
        <Avatar name={name} size={44} photoUrl={photoUrl} />
        <IdentityText>
          <Name>{firstNameOf(name)}</Name>
          <Role>{roleLabel}</Role>
        </IdentityText>
      </Identity>
      <Divider />
      {sections.map((section) => (
        <Item key={section.path} type="button" role="menuitem" onClick={() => onOpen(section.path)}>
          <section.icon size={16} />
          {section.label}
        </Item>
      ))}
      {onLogout && (
        <LogoutAction>
          <Button type="button" variant="secondary" size="lg" fullWidth onClick={onLogout}>
            <LogOut size={16} />
            Sair
          </Button>
        </LogoutAction>
      )}
    </>
  );
}

export function ProfileMenu() {
  const { user } = useAuthCtx();
  const navigate = useNavigate();
  const photoUrl = useUserPhotoUrl();
  const desktop = useMediaQuery(SIDEMENU_MEDIA);
  const logout = useLogout();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmingLogout, setConfirmingLogout] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const menuPresent = usePresence(popoverOpen, POPOVER_EXIT_MS);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!popoverOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setPopoverOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPopoverOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [popoverOpen]);

  if (!user) return null;

  const roleLabel = ROLE_LABELS[user.role as UserRole] ?? '';

  const openSection = (path: string) => {
    setPopoverOpen(false);
    setSheetOpen(false);
    navigate(path);
  };

  const confirmLogout = () => {
    setSheetOpen(false);
    setConfirmingLogout(true);
  };

  const summary = (
    <ProfileSummary
      name={user.name}
      photoUrl={photoUrl}
      roleLabel={roleLabel}
      sections={profileSections(user.id, user.role)}
      onOpen={openSection}
    />
  );

  const toggle = () => {
    if (desktop) {
      setPopoverOpen((current) => !current);
      return;
    }
    setSheetOpen(true);
  };

  return (
    <Wrap ref={wrapRef}>
      <Trigger
        type="button"
        aria-label="Menu do usuário"
        aria-haspopup="true"
        aria-expanded={popoverOpen}
        onClick={toggle}
      >
        <Avatar name={user.name} size={36} photoUrl={photoUrl} />
        <TriggerName>{firstNameOf(user.name)}</TriggerName>
      </Trigger>
      {desktop && menuPresent.mounted && (
        <Popover role="menu" $closing={menuPresent.closing}>
          {summary}
        </Popover>
      )}
      {sheetOpen && (
        <BottomSheet title="Minha conta" onClose={() => setSheetOpen(false)}>
          <ProfileSummary
            name={user.name}
            photoUrl={photoUrl}
            roleLabel={roleLabel}
            sections={profileSections(user.id, user.role)}
            onOpen={openSection}
            onLogout={confirmLogout}
          />
        </BottomSheet>
      )}
      {confirmingLogout && (
        <BottomSheet title="Sair da conta?" onClose={() => setConfirmingLogout(false)}>
          <Typography type="p">Você precisará entrar de novo para acessar o sistema.</Typography>
          <SheetActions>
            <Button
              type="button"
              variant="danger"
              size="lg"
              fullWidth
              onClick={() => {
                setConfirmingLogout(false);
                logout();
              }}
            >
              <LogOut size={16} />
              Sair
            </Button>
            <Button type="button" variant="secondary" size="lg" fullWidth onClick={() => setConfirmingLogout(false)}>
              Voltar
            </Button>
          </SheetActions>
        </BottomSheet>
      )}
    </Wrap>
  );
}
