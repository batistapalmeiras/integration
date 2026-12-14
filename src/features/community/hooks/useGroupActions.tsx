// Local
import { CommunityGroup, GroupInput } from '../../../shared/domain/communityGroups';
import {
  addPeopleToMinistry,
  addPeopleToSmallGroup,
  deleteMinistry,
  deleteSmallGroup,
  removePersonFromMinistry,
  removePersonFromSmallGroup,
  updateMinistry,
  updateSmallGroup,
} from '../../../shared/repositories/communityGroups';
import { GroupDetailState } from './useGroupDetail';
import { refreshGroupLists } from './useGroupList';

export type GroupActions = ReturnType<typeof useGroupActions>;

export function useGroupActions({ isPg, groupType, reload }: GroupDetailState, group: CommunityGroup) {
  const save = async (input: GroupInput) => {
    if (isPg) await updateSmallGroup(group.id, input);
    else await updateMinistry(group.id, input);

    await reload();
  };

  const addPeople = async (personIds: string[]) => {
    if (isPg) await addPeopleToSmallGroup(group.id, personIds);
    else await addPeopleToMinistry(group.id, personIds);

    await reload();
  };

  const removePerson = async (personId: string) => {
    if (isPg) await removePersonFromSmallGroup(group.id, personId);
    else await removePersonFromMinistry(group.id, personId);

    await reload();
  };

  const deleteGroup = async () => {
    await (isPg ? deleteSmallGroup : deleteMinistry)(group.id);
    await refreshGroupLists(groupType);
  };

  return { save, addPeople, removePerson, deleteGroup };
}
