// React
import { useState } from 'react';
// Libs
import { Button, formatCPF, isCompletePhone, isValidCpf, maskPhone, SegmentedControl, text } from 'bp-kit';
// Local
import { TextField } from '../../../components/TextField';
import { findPerson } from '../../../model/responses';
import { usePeople } from '../../../hooks/usePeople';
import { PublicActions, PublicStack } from '../styles/index';
import { ContactKind, FormPerson } from '../../../model/types';

interface IIdentifyStepProps {
  onIdentified: (kind: ContactKind, value: string, found: FormPerson | undefined) => void;
}

const KIND_OPTIONS: { value: ContactKind; label: string }[] = [
  { value: 'phone', label: 'Telefone' },
  { value: 'cpf', label: 'CPF' },
];

const MASKS: Record<ContactKind, (value: string) => string> = { phone: maskPhone, cpf: formatCPF };

const LABELS: Record<ContactKind, string> = { phone: 'Seu telefone', cpf: 'Seu CPF' };

const PLACEHOLDERS: Record<ContactKind, string> = { phone: '(00) 00000-0000', cpf: '000.000.000-00' };

const INVALID: Record<ContactKind, string> = {
  phone: text.validation.phoneIncomplete,
  cpf: text.validation.cpfInvalid,
};

function isValid(kind: ContactKind, value: string): boolean {
  return kind === 'phone' ? isCompletePhone(value) : isValidCpf(value);
}

export function IdentifyStep({ onIdentified }: IIdentifyStepProps) {
  const people = usePeople();

  const [kind, setKind] = useState<ContactKind>('phone');
  const [value, setValue] = useState('');
  const [error, setError] = useState<string>();

  const changeKind = (next: ContactKind) => {
    setKind(next);
    setValue('');
    setError(undefined);
  };

  const submit = () => {
    if (!isValid(kind, value)) {
      setError(INVALID[kind]);
      return;
    }

    onIdentified(kind, value, findPerson(people, kind, value));
  };

  return (
    <PublicStack>
      <SegmentedControl
        label="Como prefere se identificar?"
        value={kind}
        onChange={changeKind}
        options={KIND_OPTIONS}
        tone="primary"
      />
      <TextField
        label={LABELS[kind]}
        type="text"
        inputMode="numeric"
        value={value}
        placeholder={PLACEHOLDERS[kind]}
        error={error}
        onChange={(next) => {
          setValue(MASKS[kind](next));
          setError(undefined);
        }}
      />
      <PublicActions>
        <Button type="button" variant="primary" onClick={submit}>
          Continuar
        </Button>
      </PublicActions>
    </PublicStack>
  );
}
