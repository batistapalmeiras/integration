// Local
import { ClassProgressStatus, PersonStatus } from '../types/person';
import { hasCompletedLessons } from './membership';

const LESSON_END_HOUR = 19;

interface IClassProgressInput {
  status: PersonStatus;
  attendedCount: number;
  lessonDates: string[];
  formFilled: boolean;
  attendedLastLesson: boolean;
  today: string;
  hour: number;
}

export function classProgressStatus({
  status,
  attendedCount,
  lessonDates,
  formFilled,
  attendedLastLesson,
  today,
  hour,
}: IClassProgressInput): ClassProgressStatus | null {
  if (status !== 'integration' || lessonDates.length === 0) return null;

  const lastLessonDate = lessonDates.reduce((last, date) => (date > last ? date : last));
  const completed = hasCompletedLessons(attendedCount, lessonDates.length);

  const makeupOpen = lastLessonDate < today || (lastLessonDate === today && (attendedLastLesson || hour >= LESSON_END_HOUR));

  if (!completed && makeupOpen) return 'awaiting_makeup';
  if (completed && !formFilled) return 'awaiting_form';
  if (formFilled) return 'form_filled';
  return null;
}
