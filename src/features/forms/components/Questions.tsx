// Libs
import { YesNoPrompt } from 'bp-kit';
// Local
import { QuestionStack } from '../styles/Questions';
import { AnswerValue, FormDefinition, FormResponse } from '../model/types';
import { FieldInput } from './FieldInput';
import { OfferingPicker } from './OfferingPicker';

interface IQuestionsProps {
  form: FormDefinition;
  answers: Record<string, AnswerValue>;
  errors?: Record<string, string>;
  spouseName: string | null;
  includeSpouse: boolean | null;
  responses: FormResponse[];
  offerings: string[];
  onOfferings: (offerings: string[]) => void;
  onAnswer: (fieldId: string, value: AnswerValue) => void;
  onIncludeSpouse: (include: boolean) => void;
}

export function Questions({ form, answers, errors = {}, spouseName, includeSpouse, responses, offerings, onOfferings, onAnswer, onIncludeSpouse }: IQuestionsProps) {
  return (
    <QuestionStack>
      {form.offerings.length > 0 && (
        <OfferingPicker form={form} responses={responses} selected={offerings} error={errors.offerings} onChange={onOfferings} />
      )}
      {form.fields.map((field) => (
        <FieldInput
          key={field.id}
          field={field}
          value={answers[field.id]}
          error={errors[field.id]}
          onChange={(value) => onAnswer(field.id, value)}
        />
      ))}
      {form.allowPartner && spouseName && (
        <YesNoPrompt
          label="Incluir o cônjuge nesta resposta?"
          subject={spouseName}
          value={includeSpouse}
          yesLabel="Sim, incluir"
          noLabel="Não incluir"
          onChange={onIncludeSpouse}
        />
      )}
    </QuestionStack>
  );
}
