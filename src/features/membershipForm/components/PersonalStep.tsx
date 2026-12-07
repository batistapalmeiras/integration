// React
import { Control } from 'react-hook-form';
// Libs
import { DatePicker, TextInput } from 'bp-kit';
// Local
import { FieldPair } from '../../../components/PublicPage/styles';
import { GENDER_OPTIONS, MARITAL_STATUS_OPTIONS, PROFESSION_OPTIONS } from '../../../domain/memberRecords';
import { MembershipFormValues } from '../model/types';
import { SelectField } from '../../../components/SelectField';
import { isFutureDate } from '../../../domain/dates';

interface IPersonalStepProps {
  control: Control<MembershipFormValues>;
  cpfReadOnly?: boolean;
}

export function PersonalStep({ control, cpfReadOnly = false }: IPersonalStepProps) {
  return (
    <>
      <TextInput label="Nome completo" control={control} name="name" autoComplete="name" />
      <FieldPair>
        <TextInput
          label="CPF"
          control={control}
          name="cpf"
          mask="cpf"
          readOnly={cpfReadOnly}
          inputMode="numeric"
          placeholder="000.000.000-00"
        />
        <DatePicker label="Data de nascimento" control={control} name="birthDate" isDateDisabled={isFutureDate} />
      </FieldPair>
      <FieldPair>
        <SelectField control={control} name="gender" label="Sexo" options={GENDER_OPTIONS} />
        <SelectField control={control} name="maritalStatus" label="Estado civil" options={MARITAL_STATUS_OPTIONS} />
      </FieldPair>
      <SelectField control={control} name="profession" label="Profissão" options={PROFESSION_OPTIONS} searchable />
    </>
  );
}
