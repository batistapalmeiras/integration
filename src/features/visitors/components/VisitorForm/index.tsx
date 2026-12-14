// React
import { FormEventHandler, ReactNode } from 'react';
import { Control } from 'react-hook-form';
// Libs
import { text, TextInput } from 'bp-kit';
// Local
import { PHONE_PLACEHOLDER } from '../../../../shared/domain/text';
import { CreateVisitorFormValues } from '../../model/schemas';
import { Form, InlineFields } from '../../styles/VisitorForm';

export { VisitorFormActions } from '../../styles/VisitorForm';

interface IVisitorFormProps {
  control: Control<CreateVisitorFormValues>;
  onSubmit: FormEventHandler<HTMLFormElement>;
  disabled?: boolean;
  children?: ReactNode;
}

export function VisitorForm({ control, onSubmit, disabled, children }: IVisitorFormProps) {
  return (
    <Form onSubmit={onSubmit}>
      <TextInput
        label="WhatsApp"
        control={control}
        name="phone"
        mask="phone"
        placeholder={PHONE_PLACEHOLDER}
        disabled={disabled}
      />
      <TextInput
        label={text.fields.name}
        control={control}
        name="name"
        placeholder={text.fields.fullName}
        disabled={disabled}
      />
      <InlineFields>
        <TextInput
          label="Idade (opcional)"
          control={control}
          name="age"
          type="text"
          inputMode="numeric"
          placeholder="Idade"
          disabled={disabled}
        />
        <TextInput
          label={`${text.fields.email} (opcional)`}
          control={control}
          name="email"
          type="email"
          placeholder={text.fields.emailPlaceholder}
          disabled={disabled}
        />
      </InlineFields>
      {children}
    </Form>
  );
}
