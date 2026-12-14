// React
import { ReactNode } from 'react';
// Libs
import { useAuthCtx } from 'bp-kit';
import { KeyRound } from 'lucide-react';
// Components
import { SectionItem, SectionShell } from '../../../shared/components/SectionShell';
// Local
import { personItems, profileSections } from '../../access';
import { profilePath } from '../../../routes/paths';
import { hasRole, MEMBER_RECORD_ROLES } from '../../../shared/types/enums';

interface IProfileShellProps {
  viewing?: string;
  children: ReactNode;
}

export function ProfileShell({ viewing, children }: IProfileShellProps) {
  const { user } = useAuthCtx();
  const ownProfile = !viewing || viewing === user?.id;

  if (!ownProfile) {
    const opensRecord = hasRole(user?.role, MEMBER_RECORD_ROLES);

    const items: SectionItem[] = opensRecord
      ? personItems(profilePath(viewing))
      : [{ label: 'Acesso', path: profilePath(viewing), icon: KeyRound }];

    return (
      <SectionShell title="Perfil" items={items} switcher>
        {children}
      </SectionShell>
    );
  }

  return (
    <SectionShell
      title="Perfil"
      items={profileSections(user?.id ?? '', user?.role)}
      switcher
    >
      {children}
    </SectionShell>
  );
}
