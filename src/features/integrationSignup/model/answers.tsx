// Local
import { IntegrationSignupAnswers } from '../../../domain/publicClasses';
import { baptismAnswer, maritalStatusAnswer } from '../../../domain/signupAnswers';
import { SignupFormValues } from './types';

export function toSignupAnswers(values: SignupFormValues): IntegrationSignupAnswers {
  return {
    previousChurch: values.previousChurch.trim(),
    baptismInfo: baptismAnswer(values.baptized, values.baptismChurch),
    conversionTestimony: values.conversionTestimony.trim(),
    maritalStatusStory: maritalStatusAnswer(values.maritalStatus, values.maritalStatusStory),
  };
}
