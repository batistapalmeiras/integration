export interface CohortSchedule {
  cohort_name: string;
  lesson_dates: string[];
}

export interface IntegrationSignupAnswers {
  previousChurch: string;
  baptismInfo: string;
  conversionTestimony: string;
  maritalStatusStory: string;
}

export interface MakeupLessons {
  personName: string;
  cohortName: string;
  lessonNumbers: number[];
}
