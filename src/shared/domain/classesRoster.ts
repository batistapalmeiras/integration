// Local
import { PersonStatus } from "../types/person";
import { formatTimestampDate } from "./dates";

export type CohortStatus = "active" | "closed";

export const COHORT_STATUS_LABELS: Record<CohortStatus, string> = {
  active: "Ativa",
  closed: "Encerrada",
};

export const cohortClosureText = (at: string, by: string | null): string =>
  `${formatTimestampDate(at)} · ${by ? `por ${by}` : "pelo sistema"}`;

export const toCohortStatus = (value: string): CohortStatus =>
  value === "closed" ? "closed" : "active";

interface ActiveCohort {
  id: string;
  name: string;
  status: CohortStatus;
}

export interface CohortLesson {
  id: string;
  cohort_id: string;
  number: number;
  date: string;
}

export interface CohortWithLessons {
  cohort: ActiveCohort;
  lessons: CohortLesson[];
}

export interface PersonIntegrationClass extends CohortWithLessons {
  enrollmentId: string;
  attendanceByLesson: Record<string, { id: string; attended: boolean }>;
}

export interface EnrollablePerson {
  id: string;
  name: string;
  status: PersonStatus;
}

interface CohortBoardEnrollment {
  id: string;
  cohort_id: string;
  person: {
    id: string;
    name: string;
    status: string;
    membership_interest_sent_at: string | null;
    membership_form_at: string | null;
  };
}

interface CohortBoardAttendance {
  id: string;
  enrollment_id: string;
  lesson_id: string;
  attended: boolean;
}

export interface CohortBoard {
  cohorts: CohortWithLessons[];
  enrollments: CohortBoardEnrollment[];
  attendance: CohortBoardAttendance[];
}

interface LessonRef {
  number: number;
  date: string;
}

export interface CohortProgress {
  cohortId: string;
  cohortName: string;
  nextLesson: LessonRef | null;
  enrolled: number;
}

const firstDate = (cohort: CohortWithLessons) =>
  cohort.lessons.reduce(
    (first, lesson) => (lesson.date < first ? lesson.date : first),
    cohort.lessons[0]?.date ?? "",
  );

export function cohortsProgress(
  board: CohortBoard,
  today: string,
): CohortProgress[] {
  return [...board.cohorts]
    .sort((a, b) => firstDate(b).localeCompare(firstDate(a)))
    .map((cohort) => {
      const nextLesson = [...cohort.lessons]
        .sort((a, b) => a.date.localeCompare(b.date))
        .find((l) => l.date >= today);
      return {
        cohortId: cohort.cohort.id,
        cohortName: cohort.cohort.name,
        nextLesson: nextLesson
          ? { number: nextLesson.number, date: nextLesson.date }
          : null,
        enrolled: board.enrollments.filter(
          (enrollment) => enrollment.cohort_id === cohort.cohort.id,
        ).length,
      };
    });
}
