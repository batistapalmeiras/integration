// Local
import { useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { countMinistryVolunteers, createMinistry, listMinistriesWithCounts } from '../../../shared/repositories/communityGroups';
import { countMembers } from '../../../shared/repositories/memberRecords';
import { useGroupList } from './useGroupList';

export function useMinistryList() {
  const list = useGroupList('ministries', listMinistriesWithCounts, createMinistry);
  const volunteerCount = useQuery(queryKeys.ministryVolunteerCount, countMinistryVolunteers).data;
  const memberTotal = useQuery(queryKeys.memberTotal, countMembers).data;

  return { ...list, volunteerCount, memberTotal };
}
