// Local
import { defaultVolunteerPassword } from '../../../shared/domain/volunteers';
import { invalidateQueries } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { createVolunteer } from '../../../shared/repositories/volunteers';
import { UserRole } from '../../../shared/types/enums';

export async function grantAccess(personId: string, role: UserRole): Promise<void> {
  await createVolunteer({ personId, password: defaultVolunteerPassword(), role });

  await Promise.all([
    invalidateQueries(queryKeys.volunteers),
    invalidateQueries(queryKeys.volunteerCandidates),
    invalidateQueries(queryKeys.personVolunteer(personId)),
    invalidateQueries(queryKeys.personAccess(personId)),
  ]);
}
