// React
import { Control } from 'react-hook-form';
// Libs
import { text, TextInput } from 'bp-kit';
// Local
import { PHONE_PLACEHOLDER } from '../../../shared/domain/text';
import { MembershipFormValues, PhoneField } from '../model/types';

interface IContactFieldsProps {
  control: Control<MembershipFormValues>;
  phone: PhoneField;
}

export function ContactFields({ control, phone }: IContactFieldsProps) {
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
      {phone !== 'hidden' && (
        <TextInput
          label={phone === 'optional' ? 'Telefone (opcional)' : 'Telefone'}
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
