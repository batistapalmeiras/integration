// Local
import { MaritalStatus } from '../../../shared/domain/memberRecords';
import { CohortSchedule } from '../../../shared/domain/publicClasses';
import { YesNo } from '../../../shared/domain/text';

export type SignupStep = 'intro' | 'phone' | 'form' | 'confirmation';

export interface SignupFormValues {
  name: string;
  baptized: YesNo | '';
  baptismChurch: string;
  previousChurch: string;
  conversionTestimony: string;
  maritalStatus: MaritalStatus | '';
  maritalStatusStory: string;
}

export interface SignupProgress {
  step: SignupStep;
  phone: string;
  name: string;
  formValues?: Partial<SignupFormValues>;
  result?: CohortSchedule;
}
