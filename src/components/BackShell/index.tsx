// React
import { ReactNode } from 'react';
// Local
import { BackArrowHiddenContext } from '../Layout/backArrow';
import { SectionShell } from '../SectionShell';

export function BackShell({ children }: { children: ReactNode }) {
  return (
    <BackArrowHiddenContext.Provider value>
      <SectionShell>{children}</SectionShell>
    </BackArrowHiddenContext.Provider>
  );
}
