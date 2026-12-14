// Local
import { CommunityGroupWithCount, GroupInput } from '../../../shared/domain/communityGroups';
import { invalidateQueries, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';

export type GroupType = 'small-groups' | 'ministries';

export function refreshGroupLists(type: GroupType): Promise<void> {
  return Promise.all([
    invalidateQueries(queryKeys.groupsWithCounts(type)),
    invalidateQueries(type === 'small-groups' ? queryKeys.smallGroups : queryKeys.ministries, { refetchActive: false }),
  ]).then(() => undefined);
}

export function useGroupList(
  type: GroupType,
  list: () => Promise<CommunityGroupWithCount[]>,
  create: (input: GroupInput) => Promise<void>,
) {
  const query = useQuery(queryKeys.groupsWithCounts(type), list);

  const add = async (input: GroupInput) => {
    await create(input);
    await refreshGroupLists(type);
  };

  return { rows: query.data ?? [], loading: query.loading, error: query.error, add };
}
