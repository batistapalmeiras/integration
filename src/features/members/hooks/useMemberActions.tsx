// Local
import { invalidateQueries, markPipelineStale } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { savePersonCommunity } from '../../../shared/repositories/communityGroups';
import { setRegistrationConfirmed } from '../../../shared/repositories/memberRecords';

export function useMemberActions(personId: string) {
  const setConfirmed = async (confirmed: boolean) => {
    await setRegistrationConfirmed(personId, confirmed);
    await Promise.all([invalidateQueries(queryKeys.memberPage(personId)), invalidateQueries(queryKeys.members)]);
  };

  const saveCommunity = async (smallGroupIds: string[], ministryIds: string[]) => {
    await savePersonCommunity(personId, smallGroupIds, ministryIds);
    await markPipelineStale();
    await invalidateQueries(queryKeys.memberPage(personId));
  };

  return { setConfirmed, saveCommunity };
}
