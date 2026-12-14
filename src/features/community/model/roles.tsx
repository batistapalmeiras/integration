// Local
import { CommunityGroup } from '../../../shared/domain/communityGroups';

export function rolesOf(group: CommunityGroup, personId: string): string[] {
  return [group.leaderIds.includes(personId) && 'Líder', group.hostIds.includes(personId) && 'Anfitrião'].filter(
    (role): role is string => !!role,
  );
}
