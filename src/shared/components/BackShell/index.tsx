// React
import { ReactNode } from 'react';
// Local
import { BackArrowHiddenContext } from '../Layout/backArrow';
import { SectionShell } from '../SectionShell';

export function BackShell({ wide = false, children }: { wide?: boolean; children: ReactNode }) {
  return (
    <BackArrowHiddenContext.Provider value>
      <SectionShell wide={wide}>{children}</SectionShell>
    </BackArrowHiddenContext.Provider>
  );
}
