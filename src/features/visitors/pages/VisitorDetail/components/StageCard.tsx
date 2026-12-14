// React
import { ReactNode } from 'react';
// Components
import { IconBadge } from '../../../../../shared/components/MenuOptions';
import { PanelTitle } from '../../../../../shared/components/Panel';
// Local
import { Hint } from '../../../components/Hint';
import { Eyebrow, StageStack, StageSummary, StageSummaryTitle, StageSurface } from '../styles/StageCard';
import { StageCardSummary } from '../types';

interface IStageCardProps {
  title: string;
  summary: StageCardSummary;
  children?: ReactNode;
}

export function StageCard({ title, summary, children }: IStageCardProps) {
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
