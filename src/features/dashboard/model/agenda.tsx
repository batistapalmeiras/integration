// Local
import { CohortProgress } from '../../../shared/domain/classesRoster';
import { UpcomingLesson } from '../../../shared/domain/cohortSchedule';
import { todayKey, weekdayLabel } from '../../../shared/domain/dates';
import { plural } from '../../../shared/domain/text';
import { AgendaEntry, UpcomingCoffee, UpcomingCohort } from './types';

function dayLabel(date: string): string {
  return date === todayKey() ? 'Hoje' : weekdayLabel(date);
}

export function coffeeEntry(coffee: UpcomingCoffee): AgendaEntry {
  return {
    date: coffee.eventDate,
    title: 'Café de Boas-vindas',
    detail: `${dayLabel(coffee.eventDate)}, 17:30 · ${plural(coffee.rosterCount, 'pessoa na lista', 'pessoas na lista')}`,
  };
}

function cohortEntry(cohort: UpcomingCohort): AgendaEntry {
  return {
    date: cohort.firstLesson,
    title: `1ª aula da ${cohort.name}`,
    detail: 'As inscrições fecham às 17:30',
  };
}

function lessonEntry(lesson: UpcomingLesson): AgendaEntry {
  return {
    date: lesson.date,
    title: `Aula ${lesson.number}`,
    detail: dayLabel(lesson.date),
  };
}

export function agendaEntries({
  coffee,
  cohort,
  lessons,
}: {
  coffee: UpcomingCoffee | null;
  cohort: UpcomingCohort | null;
  lessons: UpcomingLesson[];
}): AgendaEntry[] {
  return [
    ...(coffee ? [coffeeEntry(coffee)] : []),
    ...(cohort ? [cohortEntry(cohort)] : []),
    ...lessons.map(lessonEntry),
  ].sort((a, b) => a.date.localeCompare(b.date));
}

export function teacherAgendaEntries(cohorts: CohortProgress[]): AgendaEntry[] {
  return cohorts
    .filter((cohort) => cohort.nextLesson)
    .map((cohort) => ({
      date: cohort.nextLesson!.date,
      title: `Aula ${cohort.nextLesson!.number} da ${cohort.cohortName}`,
      detail: `${dayLabel(cohort.nextLesson!.date)} · ${plural(cohort.enrolled, 'inscrito', 'inscritos')}`,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
}
