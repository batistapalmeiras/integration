// React
import { ChangeEvent, InputHTMLAttributes } from 'react';
// Libs
import { BaseInput, InputField } from 'bp-kit';

interface Props extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label?: string;
  error?: string;
  value: string | number;
  onChange: (value: string) => void;
}

export function TextField({ label, error, onChange, ...rest }: Props) {
  return (
    <BaseInput label={label} error={error}>
      <InputField
        {...rest}
        aria-invalid={!!error}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
      />
    </BaseInput>
  );
}
