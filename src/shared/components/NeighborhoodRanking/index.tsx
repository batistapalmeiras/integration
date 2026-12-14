// Components
import { ListRowButton } from '../List';
// Local
import { formatPercent, NeighborhoodStat } from '../../domain/neighborhoods';
import {
  NeighborhoodBody,
  NeighborhoodDetail,
  NeighborhoodList,
  NeighborhoodName,
  NeighborhoodShare,
  NeighborhoodTop,
  RankingItem,
} from './styles';

interface INeighborhoodRankingProps {
  stats: NeighborhoodStat[];
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
}

interface INeighborhoodRowProps {
  stat: NeighborhoodStat;
}

const memberLabel = (members: number) => `${members} ${members === 1 ? 'membro' : 'membros'}`;

export function NeighborhoodRow({ stat }: INeighborhoodRowProps) {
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

export function NeighborhoodRanking({ stats, selectedKey, onSelect }: INeighborhoodRankingProps) {
  return (
    <NeighborhoodList aria-label="Bairros">
      {stats.map((stat) => (
        <RankingItem key={stat.key} $selected={stat.key === selectedKey}>
          <ListRowButton type="button" aria-pressed={stat.key === selectedKey} onClick={() => onSelect(stat.key)}>
            <NeighborhoodRow stat={stat} />
          </ListRowButton>
        </RankingItem>
      ))}
    </NeighborhoodList>
  );
}
