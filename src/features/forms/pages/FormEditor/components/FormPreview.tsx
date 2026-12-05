// React
import { useState } from 'react';
// Libs
import { Button } from 'bp-kit';
// Local
import { PreviewBadge, PreviewShell } from '../styles/FormPreview';
import { hasLimit } from '../../../model/forms';
import { AnswerValue, FormDefinition } from '../../../model/types';
import { FormIntro } from '../../../components/FormIntro';
import { Questions } from '../../../components/Questions';

export function FormPreview({ form }: { form: FormDefinition }) {
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [includeSpouse, setIncludeSpouse] = useState<boolean | null>(null);
  const [offerings, setOfferings] = useState<string[]>([]);

  return (
    <PreviewShell>
      <PreviewBadge>Como a pessoa vai ver</PreviewBadge>
      <FormIntro form={form} />
      <Questions
        form={form}
        answers={answers}
        spouseName="Nome do cônjuge"
        includeSpouse={includeSpouse}
        responses={[]}
        offerings={offerings}
        onOfferings={setOfferings}
        onAnswer={(fieldId, value) => setAnswers((previous) => ({ ...previous, [fieldId]: value }))}
        onIncludeSpouse={setIncludeSpouse}
      />
      <Button type="button" variant="primary" disabled>
        {hasLimit(form) ? 'Quero me inscrever' : 'Enviar resposta'}
      </Button>
    </PreviewShell>
  );
}
