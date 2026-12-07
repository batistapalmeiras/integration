// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { Button, maskPhone, Typography } from 'bp-kit';
import { z } from 'zod';
// Local
import { Form } from '../../../components/PublicPage/styles';
import { TeamContactError } from '../../../components/PublicPage/TeamContactError';
import { NotYouLink, useKnownVisitor, VisitorPhoneField } from '../../../components/PublicPage/VisitorPhoneField';
import { useAsyncAction } from '../../../lib/useAsyncAction';
import { completePhone } from '../../../lib/validation';
import { checkMakeupPhone, MakeupLessons } from '../../../repositories/publicForms';

const identificationSchema = z.object({ phone: completePhone });

interface IIdentificationStepProps {
  onFound: (phone: string, lessons: MakeupLessons) => void;
}

export function IdentificationStep({ onFound }: IIdentificationStepProps) {
  const { known, forget } = useKnownVisitor();
  const { control, handleSubmit, setValue } = useForm<z.infer<typeof identificationSchema>>({
    resolver: zodResolver(identificationSchema),
    defaultValues: { phone: known ? maskPhone(known.phone) : '' },
  });
  const { run, running: checking, error } = useAsyncAction();

  const onSubmit = handleSubmit(async ({ phone }) => {
    const result = await run(() => checkMakeupPhone(phone));
    if (result) onFound(phone, result);
  });

  return (
    <Form onSubmit={onSubmit}>
      <Typography type="p">
        Aqui você repõe as aulas da Classe de Integração que perdeu. A reposição fica disponível a partir do dia da
        última aula da sua turma.
      </Typography>
      <VisitorPhoneField
        control={control}
        known={known}
        prompt="Para começar, digite o número de WhatsApp que você usou na inscrição da Integração."
        knownPrompt="Que bom ter você de volta! Toque em Continuar para ver as aulas que faltam."
      />
      {error && <TeamContactError message={error} stage="class" />}
      <Button type="submit" variant="primary" size="lg" fullWidth loading={checking} loadingText="Verificando...">
        Continuar
      </Button>
      {known && (
        <NotYouLink
          onClick={() => {
            forget();
            setValue('phone', '');
          }}
        />
      )}
    </Form>
  );
}
