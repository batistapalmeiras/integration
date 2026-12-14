// React
import { useState } from 'react';
// Local
import { errorMessage } from '../../../shared/lib/queryCache';
import { MembershipFormAnswers } from '../../../shared/domain/publicMembership';
import { uploadChosenPhoto } from '../../memberPhoto';
import { toMembershipFormAnswers } from '../model/answers';
import { MembershipFormValues } from '../model/types';

export function useSubmitMembershipAnswers<Result>(send: (answers: MembershipFormAnswers) => Promise<Result>) {
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const submit = async (values: MembershipFormValues): Promise<{ result: Result } | null> => {
    setSubmitting(true);
    setSubmitError(null);

    try {
      const photoToken = values.photo ? await uploadChosenPhoto(values.photo) : '';
      return { result: await send(toMembershipFormAnswers(values, photoToken)) };
    } catch (e) {
      setSubmitError(errorMessage(e));
      return null;
    } finally {
      setSubmitting(false);
    }
  };

  return { submit, submitting, submitError };
}
