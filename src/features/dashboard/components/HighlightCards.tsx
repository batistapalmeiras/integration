// Libs
import { StatCard, StatLabel } from 'bp-kit';
// Components
import { IconBadge } from '../../../shared/components/MenuOptions';
// Local
import { minCardWidth } from '../model/highlights';
import { Highlight } from '../model/types';
import { CardLink, HighlightValue } from '../styles';
import { Highlights, StatRow, StatText } from '../styles/HighlightCards';

interface IHighlightCardsProps {
  label: string;
  items: Highlight[];
}

export function HighlightCards({ label, items }: IHighlightCardsProps) {
  return (
    <Highlights aria-label={label} $count={items.length} $minCardWidth={minCardWidth(items)}>
      {items.map((item) => (
        <StatCard key={item.label}>
          <StatRow>
            <IconBadge>
              <item.icon size={22} />
            </IconBadge>
            <StatText $singleLine>
              <StatLabel title={item.label}>{item.label}</StatLabel>
              <HighlightValue>{item.value}</HighlightValue>
              {item.link && item.path && <CardLink to={item.path}>{item.link}</CardLink>}
            </StatText>
          </StatRow>
        </StatCard>
      ))}
    </Highlights>
  );
}
