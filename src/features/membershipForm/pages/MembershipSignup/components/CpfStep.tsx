// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { isValidCpf, text, TextInput } from 'bp-kit';
import { z } from 'zod';
// Local
import { MembershipIntro, MembershipStartButton } from '../../..';
import { Form } from '../../../../../shared/components/PublicPage/styles';
import { TeamContactError } from '../../../../../shared/components/PublicPage/TeamContactError';
import { useAsyncAction } from '../../../../../shared/lib/useAsyncAction';
import { checkMembershipSignupCpf } from '../../../services/publicMembership';

const cpfSchema = z.object({
  cpf: z.string().refine(isValidCpf, text.validation.cpfInvalid),
});

interface ICpfStepProps {
  initialCpf: string;
  onAvailable: (cpf: string) => void;
}

export function CpfStep({ initialCpf, onAvailable }: ICpfStepProps) {
  const { run, running: checking, error } = useAsyncAction();

  const { control, handleSubmit } = useForm<z.infer<typeof cpfSchema>>({
    resolver: zodResolver(cpfSchema),
    defaultValues: { cpf: initialCpf },
  });

  const onSubmit = handleSubmit(async ({ cpf }) => {
    const available = await run(async () => {
      await checkMembershipSignupCpf(cpf);
      return true;
    });

    if (available) onAvailable(cpf);
  });

  return (
    <Form onSubmit={onSubmit}>
      <MembershipIntro />
      <TextInput
        label="Para começar, digite seu CPF"
        control={control}
        name="cpf"
        mask="cpf"
        inputMode="numeric"
        placeholder="000.000.000-00"
        autoFocus
      />
      {error && <TeamContactError message={error} stage="class" />}
      <MembershipStartButton checking={checking} />
    </Form>
  );
}
