// Local
import { useQuery } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { countSmallGroupPeople, createSmallGroup, listSmallGroupsWithCounts } from '../../../repositories/communityGroups';
import { countMembers } from '../../../repositories/memberRecords';
import { useGroupList } from './useGroupList';

export function useSmallGroupList() {
  const list = useGroupList('small-groups', listSmallGroupsWithCounts, createSmallGroup);
  const peopleCount = useQuery(queryKeys.smallGroupPeopleCount, countSmallGroupPeople).data;
  const memberTotal = useQuery(queryKeys.memberTotal, countMembers).data;

  return { ...list, peopleCount, memberTotal };
}
