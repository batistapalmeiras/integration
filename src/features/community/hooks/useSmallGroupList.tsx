// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { countSmallGroupPeople, createSmallGroup, listSmallGroupsWithCounts } from '../../../shared/repositories/communityGroups';
import { countMembers } from '../../../shared/repositories/memberRecords';
import { useGroupList } from './useGroupList';

export function useSmallGroupList() {
  const list = useGroupList('small-groups', listSmallGroupsWithCounts, createSmallGroup);
  const peopleCount = useQuery(queryKeys.smallGroupPeopleCount, countSmallGroupPeople).data;
  const memberTotal = useQuery(queryKeys.memberTotal, countMembers).data;

  return { ...list, peopleCount, memberTotal };
}
