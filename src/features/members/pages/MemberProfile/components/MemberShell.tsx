// React
import { ReactNode } from 'react';
// Components
import { SectionShell } from '../../../../../shared/components/SectionShell';
// Local
import { personItems } from '../../../../access';
import { memberPath } from '../../../../../routes/paths';
import { useAnswers } from '../../../hooks/useAnswers';

export function MemberShell({ personId, children }: { personId: string; children: ReactNode }) {
  const { fromIntegration } = useAnswers(personId);

  return (
    <SectionShell title="Perfil" items={personItems(memberPath(personId), { integration: fromIntegration })} switcher>
      {children}
    </SectionShell>
  );
}
