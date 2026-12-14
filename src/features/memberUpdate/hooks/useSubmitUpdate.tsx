// Local
import { useAsyncAction } from '../../../shared/lib/useAsyncAction';
import { MembershipFormValues } from '../../membershipForm';
import { toUpdateAnswers } from '../model/form';
import { submitMemberProfession, submitMemberUpdate } from '../services/memberUpdate';

export function useSubmitUpdate(confirmed: boolean) {
  const { run, running, error } = useAsyncAction();

  const submit = (values: MembershipFormValues) =>
    run(async () => {
      if (confirmed) await submitMemberProfession(values.cpf, values.profession);
      else await submitMemberUpdate(toUpdateAnswers(values));
      return true;
    });

  return { submit, submitting: running, submitError: error };
}
