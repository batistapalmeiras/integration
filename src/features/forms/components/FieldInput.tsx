// Libs
import { BaseInput, Checkbox, RadioGroup, RawSelect, RawTextarea } from 'bp-kit';
// Local
import { optionsOf } from '../model/fields';
import { CheckList } from '../styles/index';
import { AnswerValue, FormField } from '../model/types';
import { TextField } from './TextField';

interface IFieldInputProps {
  field: FormField;
  value: AnswerValue | undefined;
  onChange: (value: AnswerValue) => void;
  error?: string;
}

const UNTITLED_QUESTION = 'Pergunta sem título';

export function FieldInput({ field, value, onChange, error }: IFieldInputProps) {
  const title = field.label.trim() === '' ? UNTITLED_QUESTION : field.label;
  const label = field.required ? title : `${title} (opcional)`;
  const options = optionsOf(field);
  const single = typeof value === 'string' ? value : '';
  const chosen = Array.isArray(value) ? value : [];

  switch (field.type) {
    case 'textarea':
      return <RawTextarea label={label} rows={3} value={single} error={error} onChange={(e) => onChange(e.target.value)} />;
    case 'yesNo':
    case 'singleChoice':
      return (
        <RadioGroup
          name={field.id}
          label={label}
          options={options.map((option) => ({ value: option, label: option }))}
          value={single}
          onChange={onChange}
          error={error}
        />
      );
    case 'select':
      return (
        <RawSelect label={label} value={single} error={error} onChange={(e) => onChange(e.target.value)}>
          <option value="">Selecione</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </RawSelect>
      );
    case 'multiChoice':
      return (
        <BaseInput label={label} error={error}>
          <CheckList>
            {options.map((option) => (
              <Checkbox
                key={option}
                label={option}
                checked={chosen.includes(option)}
                onChange={() =>
                  onChange(chosen.includes(option) ? chosen.filter((item) => item !== option) : [...chosen, option])
                }
              />
            ))}
          </CheckList>
        </BaseInput>
      );
    case 'number':
      return <TextField label={label} type="number" inputMode="numeric" min={0} value={single} error={error} onChange={onChange} />;
    default:
      return <TextField label={label} type="text" value={single} error={error} onChange={onChange} />;
  }
}
