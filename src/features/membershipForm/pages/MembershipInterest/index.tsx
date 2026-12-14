// React
import { useEffect, useState } from 'react';
// Libs
import { isSamePhone } from 'bp-kit';
// Components
import { PublicPage } from '../../../../shared/components/PublicPage';
// Local
import { TeamContactError } from '../../../../shared/components/PublicPage/TeamContactError';
import { MembershipFormFlow } from '../../components/MembershipFormFlow';
import { useSubmitMembershipAnswers } from '../../hooks/useSubmitMembershipAnswers';
import { prefilledForm } from '../../model/answers';
import { InterestPhase } from '../../model/types';
import { saveVisitorIdentity } from '../../../../shared/lib/visitorIdentity';
import { MembershipEligibility, MembershipInterestCheck } from '../../../../shared/domain/publicMembership';
import { submitMembershipForm } from '../../services/publicMembership';
import { interestFormProgress, interestProgress } from '../../services/interestProgress';
import { ConfirmationStep } from './components/ConfirmationStep';
import { IdentificationStep } from './components/IdentificationStep';

export function MembershipInterestPage() {
  const [saved] = useState(() => interestProgress.load());
  const [phase, setPhase] = useState<InterestPhase>(saved?.phase ?? 'identification');
  const [eligibility, setEligibility] = useState<MembershipEligibility | null>(saved?.eligibility ?? null);
  const [initialValues, setInitialValues] = useState(() => interestFormProgress.load()?.values);
  const { submit, submitting, submitError } = useSubmitMembershipAnswers(submitMembershipForm);

  useEffect(() => interestProgress.save({ phase, eligibility }), [phase, eligibility]);

  const show = (next: InterestPhase) => {
    setPhase(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const open = (phone: string, found: MembershipInterestCheck) => {
    saveVisitorIdentity({ phone, name: found.name });
    setEligibility(found);

    if (found.alreadySubmitted) {
      show('done');
      return;
    }

    if (!initialValues || !isSamePhone(initialValues.phone, phone)) {
      interestFormProgress.clear();
      setInitialValues(prefilledForm(phone, found));
    }

    show('form');
  };

  if (phase === 'form' && initialValues) {
    return (
      <MembershipFormFlow
        progress={interestFormProgress}
        initialValues={initialValues}
        optionalPhone={false}
        onLeave={() => show('identification')}
        submitting={submitting}
        submitError={submitError && <TeamContactError message={submitError} stage="class" />}
        onSubmit={async (values) => {
          const sent = await submit(values);
          if (!sent) return;
          setEligibility(sent.result);
          interestFormProgress.clear();
          setInitialValues(undefined);
          show('done');
        }}
      />
    );
  }

  return (
    <PublicPage title="Ficha de Interesse do Conselho">
      {phase === 'done' ? <ConfirmationStep eligibility={eligibility} /> : <IdentificationStep onFound={open} />}
    </PublicPage>
  );
}
