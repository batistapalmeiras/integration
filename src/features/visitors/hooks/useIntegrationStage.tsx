// Local
import { PersonIntegrationClass } from '../../../shared/domain/classesRoster';
import { setQueryData, useQuery } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { getPersonIntegrationClass, toggleLessonAttendance } from '../../../shared/repositories/classesRoster';
import { VisitorActions } from './useActions';
import { VisitorProfileState } from './useProfile';

function countAttended(attendanceByLesson: PersonIntegrationClass['attendanceByLesson']): number {
  return Object.values(attendanceByLesson).filter((a) => a.attended).length;
}

export function useIntegrationStage({ id, person }: VisitorProfileState, { updateFields }: VisitorActions) {
  const integrationQuery = useQuery(queryKeys.personIntegrationClass(id), () => getPersonIntegrationClass(id), {
    enabled: person?.status === 'integration',
  });

  const integrationClass = integrationQuery.data
    ? { ...integrationQuery.data, attendedCount: countAttended(integrationQuery.data.attendanceByLesson) }
    : null;

  const toggleClassAttendance = async (lessonId: string, attended: boolean) => {
    if (!integrationClass) return;

    const saved = await toggleLessonAttendance(integrationClass.enrollmentId, lessonId, attended);

    setQueryData<PersonIntegrationClass | null>(queryKeys.personIntegrationClass(id), (current) =>
      current ? { ...current, attendanceByLesson: { ...current.attendanceByLesson, [lessonId]: saved } } : null,
    );
  };

  const markMembershipInterestSent = () => updateFields({ membership_interest_sent_at: new Date().toISOString() });

  return {
    integrationClass,
    integrationLoading: integrationQuery.loading,
    toggleClassAttendance,
    markMembershipInterestSent,
  };
}
