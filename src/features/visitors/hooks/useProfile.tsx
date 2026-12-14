// Local
import { refreshMembershipPendingCount, setQueryData, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { fetchPersonWithProfile } from '../../../shared/repositories/people';
import { EMPTY_PROFILE, PersonWithProfile } from '../../../shared/types/person';
import { MEMBERSHIP_PENDING } from '../model/constants';
import { Person } from '../model/types';

export type VisitorProfileState = ReturnType<typeof useProfile>;

export function useProfile(id: string) {
  const query = useQuery(queryKeys.person(id), () => fetchPersonWithProfile(id), { enabled: !!id });
  const person = query.data?.person ?? null;
  const profile = query.data?.profile ?? EMPTY_PROFILE;

  const setPerson = (updated: Person) => {
    const previousStatus = person?.status;

    setQueryData<PersonWithProfile>(queryKeys.person(id), (current) => ({
      person: updated,
      profile: current?.profile ?? EMPTY_PROFILE,
    }));

    if (previousStatus !== updated.status && [previousStatus, updated.status].includes(MEMBERSHIP_PENDING)) {
      refreshMembershipPendingCount();
    }
  };

  const reload = async () => {
    await query.refetch();
  };

  return {
    id,
    person,
    profile,
    setPerson,
    reload,
    loading: query.loading,
    error: query.error,
  };
}
