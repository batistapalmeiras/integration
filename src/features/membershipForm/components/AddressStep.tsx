// React
import { Control, UseFormSetValue } from 'react-hook-form';
// Local
import { MembershipFormValues } from '../model/types';
import { AddressFields } from './AddressFields';
import { ContactFields } from './ContactFields';

interface IAddressStepProps {
  control: Control<MembershipFormValues>;
  setValue: UseFormSetValue<MembershipFormValues>;
  optionalPhone: boolean;
}

export function AddressStep({ control, setValue, optionalPhone }: IAddressStepProps) {
  return (
    <>
      <ContactFields control={control} phone={optionalPhone ? 'optional' : 'hidden'} />
      <AddressFields control={control} setValue={setValue} />
    </>
  );
}
