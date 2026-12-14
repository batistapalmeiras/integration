// Local
import { formatDate } from '../../../shared/domain/dates';
import {
  closeCohort as closeCohortRow,
  createCohort as createCohortWithLessons,
  updateLessonDates as saveLessonDates,
} from '../../../shared/repositories/classesRoster';
import { MAX_COHORTS } from '../model/constants';
import { weeklyLessonDates } from '../model/lessonDates';
import { CohortBoardState } from './useBoard';

export function useActions({ canCreateCohort, cohort, lessons, selectCohort, refresh }: CohortBoardState) {
  const createCohort = async (firstDate: string) => {
    if (!canCreateCohort) {
      throw new Error(`Só é possível ter ${MAX_COHORTS} turmas ao mesmo tempo — encerre uma antes de abrir outra.`);
    }

    const lessonDates = weeklyLessonDates(firstDate);
    const name = `Turma ${formatDate(firstDate)}`;

    selectCohort(await createCohortWithLessons(name, lessonDates));
    await refresh();
  };

  const updateLessonDates = async (lessonDates: [string, string, string, string]) => {
    if (!cohort) return;

    await saveLessonDates(
      cohort.id,
      lessons.map((lesson, index) => ({ number: lesson.number, date: lessonDates[index] })),
    );

    await refresh();
  };

  const closeCohort = async () => {
    if (!cohort) return;
    await closeCohortRow(cohort.id);
    selectCohort(null);
    await refresh();
  };

  return { createCohort, updateLessonDates, closeCohort };
}
