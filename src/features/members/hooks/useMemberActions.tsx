// Local
import { invalidateQueries, markPipelineStale } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { savePersonCommunity } from '../../../shared/repositories/communityGroups';

export function useMemberActions(personId: string) {
  const saveCommunity = async (smallGroupIds: string[], ministryIds: string[]) => {
    await savePersonCommunity(personId, smallGroupIds, ministryIds);
    await markPipelineStale();
    await invalidateQueries(queryKeys.memberPage(personId));
  };

  return { saveCommunity };
}
