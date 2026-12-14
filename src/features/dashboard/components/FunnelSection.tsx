// Libs
import { StatCard, StatLabel } from 'bp-kit';
// Components
import { IconBadge } from '../../../shared/components/MenuOptions';
import { PersonStatus, STATUS_META } from '../../../shared/types/person';
// Local
import { INTEGRATION_FUNNEL } from '../model/constants';
import { FunnelCounts } from '../model/types';
import { HighlightValue } from '../styles';
import { StageGrid, StageLink, StageStat } from '../styles/FunnelSection';

interface IFunnelCardsProps {
  counts: FunnelCounts;
}

function StageIcon({ status }: { status: PersonStatus }) {
  const Icon = STATUS_META[status].icon;
  return <Icon size={22} />;
}

export function FunnelCards({ counts }: IFunnelCardsProps) {
  return (
    <StageGrid aria-labelledby="integration">
      {INTEGRATION_FUNNEL.map((stage) => (
        <StageLink key={stage.status} to={stage.path}>
          <StatCard>
            <StageStat>
              <IconBadge>
                <StageIcon status={stage.status} />
              </IconBadge>
              <div>
                <StatLabel>{STATUS_META[stage.status].label}</StatLabel>
                <HighlightValue>{counts[stage.status] ?? 0}</HighlightValue>
              </div>
            </StageStat>
          </StatCard>
        </StageLink>
      ))}
    </StageGrid>
  );
}
