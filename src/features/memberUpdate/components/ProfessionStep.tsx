// React
import { Control } from 'react-hook-form';
// Components
import { SelectField } from '../../../shared/components/SelectField';
import { PageLead } from '../../../shared/components/PublicPage/styles';
// Local
import { PROFESSION_OPTIONS } from '../../../shared/domain/memberRecords';
import { MembershipFormValues } from '../../membershipForm';

interface IProfessionStepProps {
  control: Control<MembershipFormValues>;
}

export function ProfessionStep({ control }: IProfessionStepProps) {
  return (
    <>
      <PageLead>Seus dados já foram atualizados e estão confirmados. Precisamos apenas que você informe a sua profissão.</PageLead>
      <SelectField control={control} name="profession" label="Profissão" options={PROFESSION_OPTIONS} searchable />
    </>
  );
}
