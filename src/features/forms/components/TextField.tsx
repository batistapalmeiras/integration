// React
import { ChangeEvent, InputHTMLAttributes } from 'react';
// Libs
import { BaseInput, ClearableInput } from 'bp-kit';

interface ITextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  label?: string;
  error?: string;
  value: string | number;
  onChange: (value: string) => void;
}

export function TextField({ label, error, onChange, ...rest }: ITextFieldProps) {
  return (
    <BaseInput label={label} error={error}>
      <ClearableInput
        {...rest}
        aria-invalid={!!error}
        onChange={(event: ChangeEvent<HTMLInputElement>) => onChange(event.target.value)}
        onClear={() => onChange('')}
      />
    </BaseInput>
  );
}
