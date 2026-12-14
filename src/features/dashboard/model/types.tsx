// React
import { ComponentType } from 'react';
// Local
import { UpcomingLesson } from '../../../shared/domain/cohortSchedule';
import { CohortProgress } from '../../../shared/domain/classesRoster';
import { MakeupNote } from '../../../shared/domain/lessonMakeups';
import { PersonStatus } from '../../../shared/types/person';

export interface AgendaEntry {
  date: string;
  title: string;
  detail: string;
}

export interface UpcomingCoffee {
  eventDate: string;
  rosterCount: number;
}

export interface UpcomingCohort {
  name: string;
  firstLesson: string;
}

export interface FunnelStage {
  status: PersonStatus;
  path: string;
}

export type FunnelCounts = Partial<Record<PersonStatus, number>>;

export interface Highlight {
  label: string;
  value: number;
  icon: ComponentType<{ size?: number }>;
  link?: string;
  path?: string;
}

export interface IntegrationOverview {
  funnel: FunnelCounts;
  coffee: UpcomingCoffee | null;
  cohort: UpcomingCohort | null;
  lessons: UpcomingLesson[];
  makeupNotes: MakeupNote[];
}

export interface AdminOverview extends IntegrationOverview {
  volunteers: number;
}

export interface IntegrationTeamOverview {
  funnel: FunnelCounts;
  newThisWeek: number;
  coffee: UpcomingCoffee | null;
}

export interface TeacherOverview {
  cohorts: CohortProgress[];
  makeupNotes: MakeupNote[];
}
