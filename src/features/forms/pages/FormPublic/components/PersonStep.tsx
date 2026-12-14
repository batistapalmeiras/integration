// React
import { useState } from 'react';
// Libs
import { Button, formatCPF, isCompletePhone, isValidCpf, maskPhone, text, Typography } from 'bp-kit';
// Local
import { isEmail } from '../../../../../shared/lib/validation';
import { TextField } from '../../../components/TextField';
import { Notice, PublicActions, PublicStack } from '../styles/index';
import { FormPerson } from '../../../model/types';

interface IPersonStepProps {
  found: FormPerson | undefined;
  initial: FormPerson;
  onContinue: (person: FormPerson) => void;
  onBack: () => void;
}

type PersonErrors = Partial<Record<keyof FormPerson, string>>;

function validatePerson(person: FormPerson): PersonErrors {
  const errors: PersonErrors = {};
  if (person.name.trim() === '') errors.name = text.validation.required('seu nome');
  if (!isCompletePhone(person.phone)) errors.phone = text.validation.phoneIncomplete;
  if (!isValidCpf(person.cpf)) errors.cpf = text.validation.cpfInvalid;
  if (person.email.trim() !== '' && !isEmail(person.email)) errors.email = text.validation.emailInvalid;
  return errors;
}

export function PersonStep({ found, initial, onContinue, onBack }: IPersonStepProps) {
  const [person, setPerson] = useState(initial);
  const [errors, setErrors] = useState<PersonErrors>({});

  if (found) {
    const [firstName] = found.name.split(' ');
    return (
      <PublicStack>
        <Notice>
          <Typography type="h5">Olá, {firstName}!</Typography>
          <Typography type="p">Encontramos o cadastro de {found.name}. É você?</Typography>
        </Notice>
        <PublicActions>
          <Button type="button" variant="primary" onClick={() => onContinue(found)}>
            Sim, sou eu
          </Button>
          <Button type="button" variant="secondary" onClick={onBack}>
            Não sou eu
          </Button>
        </PublicActions>
      </PublicStack>
    );
  }

  const change = (changes: Partial<FormPerson>) => {
    setPerson((previous) => ({ ...previous, ...changes }));
    setErrors({});
  };

  const submit = () => {
    const next = validatePerson(person);
    setErrors(next);
    if (Object.keys(next).length === 0) onContinue({ ...person, name: person.name.trim(), email: person.email.trim() });
  };

  return (
    <PublicStack>
      <Typography type="p">Não encontramos seu cadastro, sem problema. Preencha seus dados para continuar.</Typography>
      <TextField
        label="Nome completo"
        type="text"
        value={person.name}
        error={errors.name}
        onChange={(name) => change({ name })}
      />
      <TextField
        label="Telefone"
        type="text"
        inputMode="numeric"
        value={person.phone}
        error={errors.phone}
        onChange={(phone) => change({ phone: maskPhone(phone) })}
      />
      <TextField
        label="CPF"
        type="text"
        inputMode="numeric"
        value={person.cpf}
        error={errors.cpf}
        onChange={(cpf) => change({ cpf: formatCPF(cpf) })}
      />
      <TextField
        label="E-mail (opcional)"
        type="email"
        value={person.email}
        error={errors.email}
        onChange={(email) => change({ email })}
      />
      <PublicActions>
        <Button type="button" variant="primary" onClick={submit}>
          Continuar
        </Button>
        <Button type="button" variant="secondary" onClick={onBack}>
          Voltar
        </Button>
      </PublicActions>
    </PublicStack>
  );
}
