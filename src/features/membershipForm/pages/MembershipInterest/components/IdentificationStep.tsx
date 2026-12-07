// React
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
// Libs
import { maskPhone } from 'bp-kit';
import { z } from 'zod';
// Local
import { MembershipIntro, MembershipStartButton } from '../../..';
import { Form } from '../../../../../components/PublicPage/styles';
import { TeamContactError } from '../../../../../components/PublicPage/TeamContactError';
import { NotYouLink, useKnownVisitor, VisitorPhoneField } from '../../../../../components/PublicPage/VisitorPhoneField';
import { useAsyncAction } from '../../../../../lib/useAsyncAction';
import { completePhone } from '../../../../../lib/validation';
import { checkMembershipInterestPhone } from '../../../services/publicMembership';
import { MembershipInterestCheck } from '../../../../../domain/publicMembership';

const identificationSchema = z.object({ phone: completePhone });

interface IIdentificationStepProps {
  onFound: (phone: string, check: MembershipInterestCheck) => void;
}

export function IdentificationStep({ onFound }: IIdentificationStepProps) {
  const { known, forget } = useKnownVisitor();

  const { control, handleSubmit, setValue } = useForm<z.infer<typeof identificationSchema>>({
    resolver: zodResolver(identificationSchema),
    defaultValues: { phone: known ? maskPhone(known.phone) : '' },
  });

  const { run, running: checking, error } = useAsyncAction();

  const onSubmit = handleSubmit(async ({ phone }) => {
    const result = await run(() => checkMembershipInterestPhone(phone));
    if (result) onFound(phone, result);
  });

  return (
    <Form onSubmit={onSubmit}>
      <MembershipIntro />
      <VisitorPhoneField
        control={control}
        known={known}
        prompt="Para começar, digite o número de WhatsApp que você usou na inscrição da Integração. É por ele que a gente encontra o seu cadastro."
        knownPrompt="Que bom ter você de volta! Toque em Começar para preencher sua ficha."
      />
      {error && <TeamContactError message={error} stage="class" />}
      <MembershipStartButton checking={checking} />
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
