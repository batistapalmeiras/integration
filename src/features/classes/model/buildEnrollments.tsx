// Local
import { CohortBoard } from '../../../shared/domain/classesRoster';
import { comparePeopleByPipeline } from '../../../shared/types/person';
import { EnrollmentRow, LessonAttendance } from './types';

export function buildEnrollments(board: CohortBoard, cohortId: string): EnrollmentRow[] {
  return board.enrollments
    .filter((e) => e.cohort_id === cohortId)
    .filter((e) => e.person.status !== 'archived')
    .map((enrollment) => {
      const own = board.attendance.filter((a) => a.enrollment_id === enrollment.id);
      return {
        id: enrollment.id,
        person: enrollment.person as EnrollmentRow['person'],
        attendanceByLesson: Object.fromEntries(own.map((a) => [a.lesson_id, a as LessonAttendance])),
        attendedCount: own.filter((a) => a.attended).length,
        formFilled: !!enrollment.person.membership_form_at,
      };
    })
    .sort((a, b) => comparePeopleByPipeline(a.person, b.person));
}
