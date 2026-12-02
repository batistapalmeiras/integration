// React
import { useState } from 'react';
// Libs
import { Button, LinkButton, useToast } from 'bp-kit';
import { Check } from 'lucide-react';
// Components
import { TonePill } from '../../../components/StatusPill';
// Local
import { formatTimestampDate } from '../../../domain/dates';
import { errorMessage, invalidateQueries } from '../../../lib/queryCache';
import { queryKeys } from '../../../lib/queryKeys';
import { setRegistrationConfirmed } from '../../../repositories/memberRecords';
import { ConfirmationGroup } from '../styles';

interface Props {
  personId: string;
  confirmedAt: string | null;
}

export function RegistrationConfirmation({ personId, confirmedAt }: Props) {
  const { show: showToast, toast } = useToast();
  const [saving, setSaving] = useState(false);

  const change = async (confirmed: boolean) => {
    setSaving(true);
    try {
      await setRegistrationConfirmed(personId, confirmed);
      await Promise.all([invalidateQueries(queryKeys.memberPage(personId)), invalidateQueries(queryKeys.members)]);
    } catch (error) {
      showToast(errorMessage(error) ?? 'Não foi possível salvar.');
    } finally {
      setSaving(false);
    }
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
