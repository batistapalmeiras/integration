// Local
import { firstLessonDate, selectUpcomingCohort, upcomingLessons } from '../../../shared/domain/cohortSchedule';
import { cohortsProgress } from '../../../shared/domain/classesRoster';
import { todayKey } from '../../../shared/domain/dates';
import { getUpcomingCoffeeRoster } from '../../../shared/repositories/cafeSchedule';
import { fetchCohortBoard, listOpenCohorts } from '../../../shared/repositories/classesRoster';
import {
  countIntegrationPeopleByStatus,
  countIntegrationPeopleCreatedSince,
} from '../../../shared/repositories/integrationPeople';
import { listRecentMakeupNotes } from '../../../shared/repositories/lessonMakeups';
import { countMembershipPending } from '../../../shared/repositories/membership';
import { countActiveVolunteers } from '../../../shared/repositories/volunteers';
import { MAKEUP_NOTES_LIMIT, NEW_PEOPLE_WINDOW_DAYS } from '../model/constants';
import { AdminOverview, IntegrationOverview, IntegrationTeamOverview, TeacherOverview } from '../model/types';

export async function loadIntegrationOverview(): Promise<IntegrationOverview> {
  const [funnel, membershipPending, coffee, openCohorts, makeupNotes] = await Promise.all([
    countIntegrationPeopleByStatus(),
    countMembershipPending(),
    getUpcomingCoffeeRoster(),
    listOpenCohorts(),
    listRecentMakeupNotes(MAKEUP_NOTES_LIMIT),
  ]);

  const cohort = selectUpcomingCohort(openCohorts);
  const firstLesson = cohort ? firstLessonDate(cohort.lessons) : null;
  return {
    funnel: { ...funnel, membership_pending: membershipPending },
    coffee,
    cohort: cohort && firstLesson ? { name: cohort.cohort.name, firstLesson } : null,
    lessons: upcomingLessons(openCohorts, todayKey()),
    makeupNotes,
  };
}

export async function loadAdminOverview(): Promise<AdminOverview> {
  const [integration, volunteers] = await Promise.all([loadIntegrationOverview(), countActiveVolunteers()]);
  return { ...integration, volunteers };
}

export async function loadIntegrationTeamOverview(): Promise<IntegrationTeamOverview> {
  const since = new Date(Date.now() - NEW_PEOPLE_WINDOW_DAYS * 24 * 60 * 60 * 1000);

  const [funnel, newThisWeek, coffee] = await Promise.all([
    countIntegrationPeopleByStatus(),
    countIntegrationPeopleCreatedSince(since),
    getUpcomingCoffeeRoster(),
  ]);

  return { funnel, newThisWeek, coffee };
}

export async function loadTeacherOverview(): Promise<TeacherOverview> {
  const [board, makeupNotes] = await Promise.all([fetchCohortBoard(), listRecentMakeupNotes(MAKEUP_NOTES_LIMIT)]);
  return { cohorts: cohortsProgress(board, todayKey()), makeupNotes };
}
