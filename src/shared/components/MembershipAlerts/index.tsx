// Libs
import { Checkbox } from 'bp-kit';
// Local
import { MEMBERSHIP_ALERT_LABELS, MembershipAlert } from '../../domain/membership';
import { setQueryData } from '../../lib/queryCache';
import { queryKeys } from '../../lib/queryKeys';
import { useAsyncAction } from '../../lib/useAsyncAction';
import { useMembershipAlerts } from '../../queries/person';
import { setMembershipAlertResolved } from '../../repositories/membership';
import { AlertAnswer, AlertItem, AlertNote, AlertSection, AlertSectionTitle, AlertTitle } from './styles';

interface IMembershipAlertsProps {
  personId: string;
  onlyPending?: boolean;
  boxed?: boolean;
}

export function MembershipAlerts({ personId, onlyPending = false, boxed = false }: IMembershipAlertsProps) {
  const query = useMembershipAlerts(personId);
  const alerts = (query.data ?? []).filter((alert) => !onlyPending || !alert.resolved);
  const { run, running: saving, error: saveError } = useAsyncAction();
  const error = saveError ?? query.error;

  if (alerts.length === 0 && !error) return null;

  const toggle = async (alert: MembershipAlert, resolved: boolean) => {
    await run(async () => {
      await setMembershipAlertResolved(personId, alert.code, resolved);
      setQueryData<MembershipAlert[]>(queryKeys.membershipAlerts(personId), (current) =>
        (current ?? []).map((item) => (item.code === alert.code ? { ...item, resolved } : item)),
      );
    });
  };

  return (
    <AlertSection $boxed={boxed}>
      <AlertSectionTitle>Pendências</AlertSectionTitle>
      {alerts.map((alert) => (
        <AlertItem key={alert.code}>
          <AlertTitle>{MEMBERSHIP_ALERT_LABELS[alert.code]}</AlertTitle>
          {alert.answer?.trim() && <AlertAnswer>Resposta na ficha: “{alert.answer.trim()}”</AlertAnswer>}
          <Checkbox
            label="Resolvido"
            checked={alert.resolved}
            disabled={saving}
            onChange={(e) => toggle(alert, e.target.checked)}
          />
        </AlertItem>
      ))}
      {error && <AlertNote>{error}</AlertNote>}
    </AlertSection>
  );
}
