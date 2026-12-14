// React
import { useState } from 'react';
import { useParams } from 'react-router-dom';
// Libs
import { formatCPF, maskPhone, Typography } from 'bp-kit';
// Components
import { PublicPage } from '../../../../shared/components/PublicPage';
// Local
import { formatDate, todayKey } from '../../../../shared/domain/dates';
import { FormIntro } from '../../components/FormIntro';
import { formStatus } from '../../model/forms';
import { responsesOf, waitlistPosition } from '../../model/responses';
import { useStore } from '../../hooks/useStore';
import { AnswerValue, ContactKind, FormDefinition, FormPerson } from '../../model/types';
import { Notice, PublicStack } from './styles/index';
import { DoneStep } from './components/DoneStep';
import { IdentifyStep } from './components/IdentifyStep';
import { PersonStep } from './components/PersonStep';
import { QuestionsStep } from './components/QuestionsStep';

type Step = 'identify' | 'person' | 'questions' | 'done';

const STEP_NUMBER: Record<Exclude<Step, 'done'>, number> = { identify: 1, person: 2, questions: 3 };

const EMPTY_PERSON: FormPerson = { name: '', phone: '', cpf: '', email: '', spouseName: null };

function unavailableMessage(form: FormDefinition | undefined, today: string): string | null {
  if (!form) return 'Este formulário não existe ou foi removido.';
  const status = formStatus(form, today);
  if (status === 'scheduled') return `As respostas abrem em ${formatDate(form.startDate)}.`;
  if (status === 'closed') return `As respostas foram encerradas em ${formatDate(form.endDate)}.`;
  return null;
}

function seedPerson(kind: ContactKind, value: string): FormPerson {
  return kind === 'phone' ? { ...EMPTY_PERSON, phone: maskPhone(value) } : { ...EMPTY_PERSON, cpf: formatCPF(value) };
}

export function FormPublicPage() {
  const { slug } = useParams();
  const { forms, responses, submitResponse } = useStore();
  const [step, setStep] = useState<Step>('identify');
  const [found, setFound] = useState<FormPerson>();
  const [seed, setSeed] = useState(EMPTY_PERSON);
  const [person, setPerson] = useState<FormPerson>(EMPTY_PERSON);
  const [responseIds, setResponseIds] = useState<string[]>([]);

  const form = forms.find((item) => item.slug === slug);
  const blocked = unavailableMessage(form, todayKey());

  if (!form || blocked) {
    return (
      <PublicPage title={form?.title ?? 'Formulário'}>
        <Notice>
          <Typography type="p">{blocked}</Typography>
        </Notice>
      </PublicPage>
    );
  }

  const formResponses = responsesOf(responses, form.id);
  const sent = formResponses.filter((item) => responseIds.includes(item.id));

  const submit = (answers: Record<string, AnswerValue>, partnerName: string | null, offerings: string[]) => {
    const created = submitResponse(form, { person, isMember: found !== undefined, partnerName, answers }, offerings);
    setResponseIds(created.map((item) => item.id));
    setStep('done');
  };

  const progress = step === 'done' ? undefined : { current: STEP_NUMBER[step], total: 3 };

  return (
    <PublicPage progress={progress}>
      <PublicStack>
        <PublicStack>
          <FormIntro form={form} />
        </PublicStack>
        {step === 'identify' && (
          <IdentifyStep
            onIdentified={(kind, value, match) => {
              setFound(match);
              setSeed(seedPerson(kind, value));
              setStep('person');
            }}
          />
        )}
        {step === 'person' && (
          <PersonStep
            found={found}
            initial={seed}
            onBack={() => setStep('identify')}
            onContinue={(confirmed) => {
              setPerson(confirmed);
              setStep('questions');
            }}
          />
        )}
        {step === 'questions' && <QuestionsStep form={form} spouseName={found ? person.spouseName : null} responses={formResponses} onSubmit={submit} onBack={() => setStep('person')} />}
        {step === 'done' && sent.length > 0 && (
          <DoneStep
            form={form}
            responses={sent}
            position={(response) => waitlistPosition(formResponses, response.id)}
          />
        )}
      </PublicStack>
    </PublicPage>
  );
}
