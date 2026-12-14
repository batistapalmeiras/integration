// React
import { ReactNode } from 'react';
// Components
// Local
import { ConsolidationKind } from '../../../shared/domain/consolidation';
import { ministryTile, smallGroupTile } from '../../community';
import { GroupCard, GroupHeader, GroupList, GroupTitle } from '../styles/GroupCards';

interface Row {
  id: string;
  groupName: string;
}

interface IGroupCardsProps<T extends Row> {
  kind: ConsolidationKind;
  rows: T[];
  renderRow: (row: T) => ReactNode;
}

function tileOf(kind: ConsolidationKind, name: string): ReactNode {
  if (kind === 'small_group') return smallGroupTile(name);
  return ministryTile(name);
}

export function GroupCards<T extends Row>({ kind, rows, renderRow }: IGroupCardsProps<T>) {
  const groupNames = [...new Set(rows.map((row) => row.groupName))];

  return (
    <>
      {groupNames.map((name) => {
        const members = rows.filter((row) => row.groupName === name);
        return (
          <GroupCard key={name} aria-label={name}>
            <GroupHeader>
              {tileOf(kind, name)}
              <GroupTitle>{name}</GroupTitle>
            </GroupHeader>
            <GroupList>{members.map((row) => renderRow(row))}</GroupList>
          </GroupCard>
        );
      })}
    </>
  );
}
