// Libs
import { Check } from 'lucide-react';
// Components
import { ListItem, ListRowButton } from '../List';
// Local
import { formatPercent, NeighborhoodStat } from '../../domain/neighborhoods';
import {
  NeighborhoodBody,
  NeighborhoodDetail,
  NeighborhoodList,
  NeighborhoodName,
  NeighborhoodShare,
  NeighborhoodTop,
} from './styles';

interface Props {
  stats: NeighborhoodStat[];
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
}

interface RowProps {
  stat: NeighborhoodStat;
}

const memberLabel = (members: number) => `${members} ${members === 1 ? 'membro' : 'membros'}`;

export function NeighborhoodRow({ stat }: RowProps) {
  return (
    <NeighborhoodBody>
      <NeighborhoodTop>
        <NeighborhoodName>{stat.neighborhood}</NeighborhoodName>
        <NeighborhoodShare>{formatPercent(stat.percent)}</NeighborhoodShare>
      </NeighborhoodTop>
      <NeighborhoodTop>
        <NeighborhoodDetail>{stat.city}</NeighborhoodDetail>
        <NeighborhoodDetail>{memberLabel(stat.members)}</NeighborhoodDetail>
      </NeighborhoodTop>
    </NeighborhoodBody>
  );
}

export function NeighborhoodRanking({ stats, selectedKey, onSelect }: Props) {
  return (
    <NeighborhoodList aria-label="Bairros">
      {stats.map((stat) => (
        <ListItem key={stat.key}>
          <ListRowButton type="button" aria-pressed={stat.key === selectedKey} onClick={() => onSelect(stat.key)}>
            <NeighborhoodRow stat={stat} />
            {stat.key === selectedKey && <Check size={16} aria-hidden="true" />}
          </ListRowButton>
        </ListItem>
      ))}
    </NeighborhoodList>
  );
}
