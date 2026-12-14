// React
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
// Libs
import { Button, Form, RadioGroup } from 'bp-kit';
import { Check } from 'lucide-react';
// Local
import { RESULT_LABELS } from '../../../model/constants';
import { ContactAttemptFormValues, contactAttemptSchema } from '../../../model/schemas';
import { FormActions } from '../../../../../shared/components/FormLayout';

const RESULT_OPTIONS = Object.entries(RESULT_LABELS).map(([value, label]) => ({ value, label }));

interface IContactTabProps {
  onSubmit: (values: ContactAttemptFormValues) => Promise<void>;
  onBack: () => void;
}

export function ContactTab({ onSubmit, onBack }: IContactTabProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<ContactAttemptFormValues>({
    resolver: zodResolver(contactAttemptSchema),
    defaultValues: { result: 'accepted' },
  });

  const submit = handleSubmit(onSubmit);

  return (
    <Form onSubmit={submit}>
      <Controller
        control={control}
        name="result"
        render={({ field }) => (
          <RadioGroup
            label="Resultado"
            name="result"
            options={RESULT_OPTIONS}
            value={field.value}
            onChange={field.onChange}
          />
        )}
      />

      <FormActions>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          <Check size={16} />
          Registrar
        </Button>
        <Button type="button" variant="secondary" onClick={onBack} disabled={isSubmitting}>
          Voltar
        </Button>
      </FormActions>
    </Form>
  );
}
