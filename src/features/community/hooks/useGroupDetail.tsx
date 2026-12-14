// Local
import { CommunityGroup, PersonInGroup } from '../../../shared/domain/communityGroups';
import { errorMessage, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { useGroupConsolidations } from '../../../shared/queries/consolidations';
import {
  getMinistry,
  getSmallGroup,
  listPeopleInMinistry,
  listPeopleInSmallGroup,
} from '../../../shared/repositories/communityGroups';
import { GroupType, refreshGroupLists } from './useGroupList';

export type GroupRouteType = 'ministerios' | 'pgs';

export type GroupDetailState = ReturnType<typeof useGroupDetail>;

export function useGroupDetail(type: GroupRouteType, id: string) {
  const isPg = type === 'pgs';
  const groupType: GroupType = isPg ? 'small-groups' : 'ministries';

  const query = useQuery(
    queryKeys.groupDetail(groupType, id),
    async (): Promise<{ group: CommunityGroup; people: PersonInGroup[] }> => {
      const getGroup = isPg ? getSmallGroup : getMinistry;
      const listPeople = isPg ? listPeopleInSmallGroup : listPeopleInMinistry;
      const [group, people] = await Promise.all([getGroup(id), listPeople(id)]);

      return { group, people };
    },
    { enabled: !!id },
  );

  const consolidating = useGroupConsolidations(isPg ? 'small_group' : 'ministry', id);

  const reload = async () => {
    await refreshGroupLists(groupType);
    await query.refetch();
  };

  return {
    isPg,
    groupType,
    label: isPg ? 'Pequeno Grupo' : 'Ministério',
    group: query.data?.group ?? null,
    people: query.data?.people ?? [],
    consolidating,
    loading: query.loading,
    error: query.error ? (errorMessage(query.error) ?? 'Erro ao carregar.') : null,
    reload,
  };
}
