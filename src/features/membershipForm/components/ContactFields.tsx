// React
import { Control } from 'react-hook-form';
// Libs
import { text, TextInput } from 'bp-kit';
// Local
import { PHONE_PLACEHOLDER } from '../../../shared/domain/text';
import { MembershipFormValues } from '../model/types';

interface IContactFieldsProps {
  control: Control<MembershipFormValues>;
  optionalPhone: boolean;
}

export function ContactFields({ control, optionalPhone }: IContactFieldsProps) {
  return (
    <>
      <TextInput
        label={text.fields.email}
        control={control}
        name="email"
        type="email"
        autoComplete="email"
        placeholder={text.fields.emailPlaceholder}
      />
      {optionalPhone && (
        <TextInput
          label="Telefone (opcional)"
          control={control}
          name="phone"
          mask="phone"
          inputMode="numeric"
          autoComplete="tel"
          placeholder={PHONE_PLACEHOLDER}
        />
      )}
    </>
  );
}
