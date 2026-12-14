// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Users, UsersRound } from 'lucide-react';
// Local
import { BadgeRow, CountBadge, TextBadge } from '../../../../shared/components/CountBadge';
import { percentOf } from '../../../../shared/domain/communityGroups';
import { AppRoute } from '../../../../routes/paths';
import { GroupTable } from '../../components/GroupTable';
import { smallGroupTile } from '../../components/GroupTile';
import { useSmallGroupList } from '../../hooks/useSmallGroupList';

export function SmallGroupsPage() {
  const navigate = useNavigate();
  const { rows, loading, error, add, peopleCount, memberTotal } = useSmallGroupList();

  return (
    <GroupTable
      title="Pequenos Grupos"
      fieldLabel="Pequeno Grupo"
      rows={rows}
      loading={loading}
      error={error}
      smallGroup
      tileFor={smallGroupTile}
      counts={
        <BadgeRow>
          <CountBadge icon={UsersRound} count={rows.length} singular="PG" plural="PGs" />
          {peopleCount !== undefined && <CountBadge icon={Users} count={peopleCount} singular="pessoa" plural="pessoas" />}
          {peopleCount !== undefined && memberTotal !== undefined && (
            <TextBadge>{`${percentOf(peopleCount, memberTotal)}% membros`}</TextBadge>
          )}
        </BadgeRow>
      }
      onAdd={add}
      onRowClick={(id) => navigate(`${AppRoute.SmallGroups}/${id}`)}
    />
  );
}
