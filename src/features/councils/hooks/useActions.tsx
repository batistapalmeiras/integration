// Local
import { Council } from '../../../shared/domain/councils';
import { invalidateQueries } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { createCouncil, deleteCouncil, updateCouncil } from '../../../shared/repositories/councils';

const refreshCouncils = () =>
  Promise.all([
    invalidateQueries(queryKeys.councils),
    invalidateQueries((key) => key[0] === 'person' && key[2] === 'member-page'),
  ]);

export function useActions(council?: Council) {
  const save = async (meetingDate: string) => {
    if (council) await updateCouncil(council.id, meetingDate);
    else await createCouncil(meetingDate);
    await refreshCouncils();
  };

  const remove = async () => {
    if (!council) return;
    await deleteCouncil(council.id);
    await refreshCouncils();
  };

  return { save, remove };
}
