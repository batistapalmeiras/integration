// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { EnrollablePerson } from '../../../shared/domain/classesRoster';
import { enrollPerson as enrollPersonRow, listEnrollablePeople } from '../../../shared/repositories/classesRoster';
import { enrollInIntegrationClass } from '../../visitors';
import { CohortBoardState } from './useBoard';

export function useEnrollment({ cohort, refresh }: CohortBoardState) {
  const { user } = useAuthCtx();

  const enrollPerson = async (person: EnrollablePerson) => {
    if (!cohort) return;
    await enrollPersonRow(person.id, cohort.id);
    await enrollInIntegrationClass(person, user?.id);
    await refresh();
  };

  return { enrollPerson, loadEnrollablePeople: listEnrollablePeople };
}
