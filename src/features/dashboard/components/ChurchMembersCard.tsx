// Libs
import { ChevronRight } from 'lucide-react';
// Local
import { NAV_ITEMS } from '../../../routes/navigation';
import { membersPath } from '../../../routes/membersPath';
import { useMembersTotal } from '../hooks/useMembersTotal';
import { ChurchButton } from '../styles';
import {
  ChurchActions,
  ChurchCard,
  ChurchCardIcon,
  ChurchCardLabel,
  ChurchCardRow,
  ChurchCardText,
  ChurchCardValue,
} from '../styles/ChurchMembersCard';

const MembersIcon = NAV_ITEMS.members.icon;

export function ChurchMembersCard() {
  const { total, loading } = useMembersTotal();

  return (
    <ChurchCard aria-labelledby="church">
      <ChurchCardIcon>
        <MembersIcon size={22} />
      </ChurchCardIcon>
      <ChurchCardRow>
        <ChurchCardText>
          <ChurchCardLabel id="church">Membros</ChurchCardLabel>
          <ChurchCardValue>{loading ? '–' : total}</ChurchCardValue>
        </ChurchCardText>
        <ChurchActions>
          <ChurchButton to={membersPath({})}>
            Ver todos
            <ChevronRight size={16} aria-hidden="true" />
          </ChurchButton>
        </ChurchActions>
      </ChurchCardRow>
    </ChurchCard>
  );
}
