// React
import { useState } from 'react';
// Local
import { errorMessage } from '../../../shared/lib/queryCache';
import { CohortSchedule } from '../../../shared/domain/publicClasses';
import { toSignupAnswers } from '../model/answers';
import { SignupFormValues } from '../model/types';
import { submitIntegrationSignup } from '../services/publicSignup';

export function useSubmit(initialResult: CohortSchedule | null = null) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CohortSchedule | null>(initialResult);

  const submit = async (phone: string, values: SignupFormValues) => {
    setSubmitting(true);
    setError(null);

    try {
      const schedule = await submitIntegrationSignup(phone, toSignupAnswers(values));
      setResult(schedule);
      return schedule;
    } catch (e) {
      setError(errorMessage(e));
      return null;
    } finally {
      setSubmitting(false);
    }
  };

  return { submit, submitting, error, result };
}
