// React
import { useEffect, useRef } from 'react';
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
  NeighborhoodLabel,
  NeighborhoodNumbers,
  RankingButton,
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
      <NeighborhoodLabel>
        <NeighborhoodName>{stat.neighborhood}</NeighborhoodName>
        {showCity && <NeighborhoodDetail>{stat.city}</NeighborhoodDetail>}
      </NeighborhoodLabel>
      <NeighborhoodNumbers>
        <NeighborhoodShare>{formatPercent(stat.percent)}</NeighborhoodShare>
        <NeighborhoodDetail>{memberLabel(stat.members)}</NeighborhoodDetail>
      </NeighborhoodNumbers>
    </NeighborhoodBody>
  );
}

export function NeighborhoodRanking({ stats, selectedKey, onSelect }: INeighborhoodRankingProps) {
  const selectedItem = useRef<HTMLLIElement>(null);

  useEffect(() => {
    selectedItem.current?.scrollIntoView?.({ block: 'nearest' });
  }, [selectedKey]);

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
              <RankingItem
                key={stat.key}
                ref={stat.key === selectedKey ? selectedItem : undefined}
                $selected={stat.key === selectedKey}
              >
                <RankingButton type="button" aria-pressed={stat.key === selectedKey} onClick={() => onSelect(stat.key)}>
                  <NeighborhoodRow stat={stat} showCity={false} />
                </RankingButton>
              </RankingItem>
            ))}
          </NeighborhoodList>
        </CitySection>
      ))}
    </div>
  );
}
