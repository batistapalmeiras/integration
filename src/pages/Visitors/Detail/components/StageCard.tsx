// React
import { ReactNode } from 'react';
// Libs
import { LucideIcon } from 'lucide-react';
// Components
import { IconBadge } from '../../../../components/MenuOptions';
import { PanelTitle } from '../../../../components/Panel';
// Local
import { Eyebrow, Hint, StageStack, StageSummary, StageSummaryTitle, StageSurface } from '../styles';

interface Summary {
  icon: LucideIcon;
  title: string;
  text: string;
}

interface Props {
  title: string;
  summary: Summary;
  children?: ReactNode;
}

export function StageCard({ title, summary, children }: Props) {
  const Icon = summary.icon;

  return (
    <StageSurface>
      <StageStack>
        <div>
          <Eyebrow>Próximo passo</Eyebrow>
          <PanelTitle>{title}</PanelTitle>
        </div>
        <StageSummary>
          <IconBadge>
            <Icon size={20} aria-hidden="true" />
          </IconBadge>
          <div>
            <StageSummaryTitle>{summary.title}</StageSummaryTitle>
            <Hint>{summary.text}</Hint>
          </div>
        </StageSummary>
        {children}
      </StageStack>
    </StageSurface>
  );
}
