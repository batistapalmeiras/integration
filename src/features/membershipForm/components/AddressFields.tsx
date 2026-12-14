// React
import { Control, UseFormSetValue, useWatch } from 'react-hook-form';
// Libs
import { onlyDigits, TextInput } from 'bp-kit';
// Local
import { ZipField, ZipAddress } from '../../../shared/components/ZipField';
import { MembershipFormValues } from '../model/types';
import { FieldRow } from '../styles/AddressStep';

interface IAddressFieldsProps {
  control: Control<MembershipFormValues>;
  setValue: UseFormSetValue<MembershipFormValues>;
}

export function AddressFields({ control, setValue }: IAddressFieldsProps) {
  const zip = useWatch({ control, name: 'zip' });
  const showAddress = onlyDigits(zip).length === 8;

  const fillAddress = (address: ZipAddress) => {
    const options = { shouldValidate: true, shouldDirty: true };
    if (address.street) setValue('street', address.street, options);
    if (address.neighborhood) setValue('neighborhood', address.neighborhood, options);
    if (address.city) setValue('city', address.city, options);
    if (address.state) setValue('state', address.state, options);
  };

  return (
    <ZipField control={control} name="zip" onAddress={fillAddress}>
      {({ looking }) =>
        showAddress &&
        !looking && (
          <>
            <TextInput label="Rua" control={control} name="street" autoComplete="address-line1" />
            <FieldRow>
              <TextInput label="Número" control={control} name="number" inputMode="numeric" />
              <TextInput label="Complemento" control={control} name="complement" placeholder="Opcional" />
            </FieldRow>
            <TextInput label="Bairro" control={control} name="neighborhood" />
            <FieldRow>
              <TextInput label="Cidade" control={control} name="city" />
              <TextInput label="Estado" control={control} name="state" placeholder="MG" maxLength={2} />
            </FieldRow>
          </>
        )
      }
    </ZipField>
  );
}
