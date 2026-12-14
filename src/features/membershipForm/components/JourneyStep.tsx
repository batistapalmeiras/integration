// React
import { Control, useWatch } from 'react-hook-form';
// Libs
import { TextInput } from 'bp-kit';
// Local
import { ENTRY_TYPE_OPTIONS, LAST_CHURCH_PROMPTS } from '../model/constants';
import { MembershipFormValues } from '../model/types';
import { Hint } from '../../../shared/components/FormLayout';
import { ChoiceField } from './ChoiceField';

interface IJourneyStepProps {
  control: Control<MembershipFormValues>;
}

export function JourneyStep({ control }: IJourneyStepProps) {
  const entryType = useWatch({ control, name: 'entryType' });
  const lastChurch = entryType ? LAST_CHURCH_PROMPTS[entryType] : null;

  return (
    <>
      <ChoiceField
        control={control}
        name="entryType"
        label="De que forma você vai se tornar membro da Igreja Batista Palmeiras?"
        options={ENTRY_TYPE_OPTIONS}
      />

      {entryType && entryType !== 'baptism' && (
        <TextInput label="Igreja onde foi batizado(a)" control={control} name="baptismChurch" />
      )}

      {lastChurch && (
        <>
          <TextInput
            label={lastChurch.label}
            control={control}
            name="lastChurch"
            placeholder={lastChurch.placeholder}
          />
          {lastChurch.hint && <Hint>{lastChurch.hint}</Hint>}
        </>
      )}
    </>
  );
}
