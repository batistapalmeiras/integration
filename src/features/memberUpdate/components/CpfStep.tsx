// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { isValidCpf, text, TextInput, Typography } from 'bp-kit';
import { z } from 'zod';
// Components
import { ErrorBlock, ErrorMsg, Form } from '../../../shared/components/PublicPage/styles';
// Local
import { SavedMemberData } from '../../../shared/domain/memberUpdate';
import { useAsyncAction } from '../../../shared/lib/useAsyncAction';
import { MembershipStartButton } from '../../membershipForm';
import { checkMemberUpdateCpf } from '../services/memberUpdate';

const cpfSchema = z.object({
  cpf: z.string().refine(isValidCpf, text.validation.cpfInvalid),
});

interface ICpfStepProps {
  onFound: (cpf: string, saved: SavedMemberData) => void;
  onAlreadyUpdated: () => void;
}

export function CpfStep({ onFound, onAlreadyUpdated }: ICpfStepProps) {
  const { run, running: checking, error } = useAsyncAction();

  const { control, handleSubmit } = useForm<z.infer<typeof cpfSchema>>({
    resolver: zodResolver(cpfSchema),
    defaultValues: { cpf: '' },
  });

  const onSubmit = handleSubmit(async ({ cpf }) => {
    const saved = await run(() => checkMemberUpdateCpf(cpf));
    if (saved) onFound(cpf, saved);
    else if (saved === null) onAlreadyUpdated();
  });

  return (
    <Form onSubmit={onSubmit}>
      <Typography type="p">
        Estamos atualizando o cadastro dos membros da Batista Palmeiras. Digite seu CPF para conferir seus dados e
        corrigir o que mudou.
      </Typography>
      <TextInput
        label="Para começar, digite seu CPF"
        control={control}
        name="cpf"
        mask="cpf"
        inputMode="numeric"
        placeholder="000.000.000-00"
        autoFocus
      />
      {error && (
        <ErrorBlock>
          <ErrorMsg>{error}</ErrorMsg>
        </ErrorBlock>
      )}
      <MembershipStartButton checking={checking} />
    </Form>
  );
}
