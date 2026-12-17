// Components
import { ListRowButton } from '../List';
// Local
import { formatPercent, groupByCity, NeighborhoodStat } from '../../domain/neighborhoods';
import {
  CityHeading,
  CitySection,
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
  showCity?: boolean;
}

const memberLabel = (members: number) => `${members} ${members === 1 ? 'membro' : 'membros'}`;

export function NeighborhoodRow({ stat, showCity = true }: INeighborhoodRowProps) {
  return (
    <NeighborhoodBody>
      <NeighborhoodTop>
        <NeighborhoodName>{stat.neighborhood}</NeighborhoodName>
        <NeighborhoodShare>{formatPercent(stat.percent)}</NeighborhoodShare>
      </NeighborhoodTop>
      <NeighborhoodTop>
        <NeighborhoodDetail>{showCity ? stat.city : ''}</NeighborhoodDetail>
        <NeighborhoodDetail>{memberLabel(stat.members)}</NeighborhoodDetail>
      </NeighborhoodTop>
    </NeighborhoodBody>
  );
}

export function NeighborhoodRanking({ stats, selectedKey, onSelect }: INeighborhoodRankingProps) {
  return (
    <div>
      {groupByCity(stats).map((group) => (
        <CitySection key={group.city} aria-label={group.city}>
          <CityHeading>
            {group.city}
            <NeighborhoodDetail>{memberLabel(group.members)}</NeighborhoodDetail>
          </CityHeading>
          <NeighborhoodList aria-label={`Bairros de ${group.city}`}>
            {group.neighborhoods.map((stat) => (
              <RankingItem key={stat.key} $selected={stat.key === selectedKey}>
                <ListRowButton type="button" aria-pressed={stat.key === selectedKey} onClick={() => onSelect(stat.key)}>
                  <NeighborhoodRow stat={stat} showCity={false} />
                </ListRowButton>
              </RankingItem>
            ))}
          </NeighborhoodList>
        </CitySection>
      ))}
    </div>
  );
}
