// Local
import { MemberFlag } from '../../../domain/memberFlags';
import { invalidateQueries } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { addMemberFlags, listMemberFlags, removeMemberFlags, saveMemberFlags } from '../../../repositories/memberFlags';

export function useFlagActions() {
  const saveFlags = async (personId: string, current: MemberFlag[], next: MemberFlag[]) => {
    await saveMemberFlags(personId, current, next);
    await invalidateQueries(queryKeys.memberPage(personId));
  };

  const flagsOf = (personId: string) => listMemberFlags(personId);

  const shareFlags = async (action: 'add' | 'remove', personId: string, flags: MemberFlag[]) => {
    await (action === 'add' ? addMemberFlags : removeMemberFlags)(personId, flags);
    await invalidateQueries(queryKeys.memberPage(personId));
  };

  return { saveFlags, flagsOf, shareFlags };
}
