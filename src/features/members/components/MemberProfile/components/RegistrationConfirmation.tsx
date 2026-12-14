// Libs
import { Button, LinkButton, useToast } from 'bp-kit';
import { Check } from 'lucide-react';
// Components
import { TonePill } from '../../../../../shared/components/StatusPill';
// Local
import { formatTimestampDate } from '../../../../../shared/domain/dates';
import { useAsyncAction } from '../../../../../shared/lib/useAsyncAction';
import { useMemberActions } from '../../../hooks/useMemberActions';
import { ConfirmationGroup } from '../../../styles/RegistrationConfirmation';

interface IRegistrationConfirmationProps {
  personId: string;
  confirmedAt: string | null;
}

export function RegistrationConfirmation({ personId, confirmedAt }: IRegistrationConfirmationProps) {
  const { show: showToast, toast } = useToast();
  const { run, running: saving } = useAsyncAction(showToast);
  const { setConfirmed } = useMemberActions(personId);

  const change = async (confirmed: boolean) => {
    await run(() => setConfirmed(confirmed));
  };

  return (
    <ConfirmationGroup>
      {confirmedAt ? (
        <>
          <TonePill $tone="success" title={`Confirmado em ${formatTimestampDate(confirmedAt)}`}>
            Cadastro confirmado
          </TonePill>
          <LinkButton disabled={saving} onClick={() => change(false)}>
            Desfazer
          </LinkButton>
        </>
      ) : (
        <Button type="button" variant="secondary" size="sm" disabled={saving} onClick={() => change(true)}>
          <Check size={16} />
          Confirmar cadastro
        </Button>
      )}
      {toast}
    </ConfirmationGroup>
  );
}
