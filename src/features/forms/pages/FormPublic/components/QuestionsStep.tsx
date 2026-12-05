// React
import { useState } from 'react';
// Libs
import { Button } from 'bp-kit';
// Local
import { Questions } from '../../../components/Questions';
import { activeOfferings, hasLimit } from '../../../model/forms';
import { missingRequired } from '../../../model/validation';
import { PublicActions, PublicStack } from '../styles/index';
import { AnswerValue, FormDefinition, FormResponse } from '../../../model/types';

interface IQuestionsStepProps {
  form: FormDefinition;
  spouseName: string | null;
  responses: FormResponse[];
  onSubmit: (answers: Record<string, AnswerValue>, partnerName: string | null, offerings: string[]) => void;
  onBack: () => void;
}

export function QuestionsStep({ form, spouseName, responses, onSubmit, onBack }: IQuestionsStepProps) {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [includeSpouse, setIncludeSpouse] = useState<boolean | null>(null);
  const [offerings, setOfferings] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const clearError = (key: string) =>
    setErrors((previous) => Object.fromEntries(Object.entries(previous).filter(([name]) => name !== key)));

  const submit = () => {
    const next = missingRequired(form.fields, answers);
    if (activeOfferings(form).length > 0 && offerings.length === 0) next.offerings = 'Escolha pelo menos um curso';
    setErrors(next);
    if (Object.keys(next).length === 0) onSubmit(answers, form.allowPartner && includeSpouse ? spouseName : null, offerings);
  };

  return (
    <PublicStack>
      <Questions
        form={form}
        answers={answers}
        errors={errors}
        spouseName={spouseName}
        includeSpouse={includeSpouse}
        responses={responses}
        offerings={offerings}
        onOfferings={(next) => {
          setOfferings(next);
          clearError('offerings');
        }}
        onAnswer={(fieldId, value) => {
          setAnswers((previous) => ({ ...previous, [fieldId]: value }));
          clearError(fieldId);
        }}
        onIncludeSpouse={setIncludeSpouse}
      />
      <PublicActions>
        <Button type="button" variant="primary" onClick={submit}>
          {hasLimit(form) ? 'Quero me inscrever' : 'Enviar resposta'}
        </Button>
        <Button type="button" variant="secondary" onClick={onBack}>
          Voltar
        </Button>
      </PublicActions>
    </PublicStack>
  );
}
