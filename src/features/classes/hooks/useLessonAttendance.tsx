// Local
import { CohortBoard } from '../../../shared/domain/classesRoster';
import { setQueryData } from '../../../shared/lib/queryCache';
import { queryKeys } from '../../../shared/lib/queryKeys';
import { toggleLessonAttendance } from '../../../shared/repositories/classesRoster';
import { LessonAttendance } from '../model/types';
import { CohortBoardState } from './useBoard';

export function useLessonAttendance({ data }: CohortBoardState) {
  const replaceAttendance = (row: LessonAttendance) =>
    setQueryData<CohortBoard>(queryKeys.cohortBoard, (current) => {
      const value = current as CohortBoard;

      const others = value.attendance.filter(
        (a) => !(a.enrollment_id === row.enrollment_id && a.lesson_id === row.lesson_id),
      );

      return { ...value, attendance: [...others, row] };
    });

  const toggleAttendance = async (enrollmentId: string, lessonId: string, attended: boolean) => {
    const previous = data?.attendance.find((a) => a.enrollment_id === enrollmentId && a.lesson_id === lessonId);
    replaceAttendance({ id: previous?.id ?? '', enrollment_id: enrollmentId, lesson_id: lessonId, attended });
    const saved = await toggleLessonAttendance(enrollmentId, lessonId, attended);
    replaceAttendance({ id: saved.id, enrollment_id: enrollmentId, lesson_id: lessonId, attended: saved.attended });
  };

  return { toggleAttendance };
}
