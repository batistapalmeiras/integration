// Local
import { usePublicMinistryNames, usePublicSmallGroups } from '../../../shared/queries/public';
import { ministryOptions } from '../model/groups';

export function usePublicGroups() {
  const ministryNames = usePublicMinistryNames();
  const smallGroups = usePublicSmallGroups();
  return {
    ministries: ministryOptions(ministryNames.data ?? []),
    smallGroups: smallGroups.error ? [] : (smallGroups.data ?? null),
    loadError: !!ministryNames.error || !!smallGroups.error,
  };
}
