// React
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
// Libs
import { Button } from 'bp-kit';
import { ArrowLeft, ArrowRight, Send } from 'lucide-react';
// Components
import { PublicPage } from '../../../components/PublicPage';
import { ActionBar, ErrorBlock, ErrorMsg, Form, PageLead } from '../../../components/PublicPage/styles';
// Local
import {
  AddressFields,
  ContactFields,
  MembershipFormValues,
  memberUpdateSchemas,
  partialResolver,
  PersonalStep,
} from '../../membershipForm';
import { useSubmitUpdate } from '../hooks/useSubmitUpdate';
import { UPDATE_STEP_TITLES } from '../model/constants';
import { updateSteps } from '../model/steps';
import { MemberUpdateSession } from '../model/types';
import { memberUpdateProgress } from '../services/progress';
import { ProfessionStep } from './ProfessionStep';

interface IUpdateFormProps {
  session: MemberUpdateSession;
  barTitle: string;
  onLeave: () => void;
  onSent: () => void;
}

export function UpdateForm({ session, barTitle, onLeave, onSent }: IUpdateFormProps) {
  const [step, setStep] = useState(session.step);
  const stepRef = useRef(session.step);
  const steps = updateSteps(session.confirmed);
  const lastStep = steps.length - 1;
  const { submit, submitting, submitError } = useSubmitUpdate(session.confirmed);

  const { control, setValue, handleSubmit, getValues, reset, watch } = useForm<MembershipFormValues>({
    resolver: partialResolver(() => memberUpdateSchemas[steps[stepRef.current]]),
    defaultValues: session.values,
  });

  useEffect(() => {
    const save = () => memberUpdateProgress.save({ cpf: session.cpf, confirmed: session.confirmed, step, values: getValues() });
    save();
    const subscription = watch(save);
    return () => subscription.unsubscribe();
  }, [session.cpf, session.confirmed, step, getValues, watch]);

  const go = (next: number) => {
    stepRef.current = next;
    reset(undefined, { keepValues: true, keepDefaultValues: true });
    setStep(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const advance = handleSubmit(async (values) => {
    if (step < lastStep) {
      window.setTimeout(() => go(step + 1));
      return;
    }

    if (await submit(values)) onSent();
  });

  return (
    <PublicPage
      barTitle={barTitle}
      title={UPDATE_STEP_TITLES[steps[step]]}
      progress={steps.length > 1 ? { current: step + 1, total: steps.length } : undefined}
    >
      <Form onSubmit={advance} noValidate>
        {steps[step] === 'personal' && (
          <>
            <PageLead>Confira as informações, corrija o que mudou e continue.</PageLead>
            <PersonalStep control={control} cpfReadOnly />
          </>
        )}
        {steps[step] === 'contact' && <ContactFields control={control} optionalPhone />}
        {steps[step] === 'address' && <AddressFields control={control} setValue={setValue} />}
        {steps[step] === 'profession' && <ProfessionStep control={control} />}

        {submitError && (
          <ErrorBlock>
            <ErrorMsg>{submitError}</ErrorMsg>
          </ErrorBlock>
        )}

        <ActionBar>
          <Button type="button" variant="secondary" size="lg" onClick={() => (step > 0 ? go(step - 1) : onLeave())}>
            <ArrowLeft size={16} />
            Voltar
          </Button>
          <Button type="submit" variant="primary" size="lg" loading={submitting} loadingText="Enviando...">
            {step === lastStep ? 'Enviar' : 'Continuar'}
            {step === lastStep ? <Send size={16} /> : <ArrowRight size={16} />}
          </Button>
        </ActionBar>
      </Form>
    </PublicPage>
  );
}
