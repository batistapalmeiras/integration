// Libs
import { Button, InfoBox, Skeleton, Typography } from 'bp-kit';
import { Check, Clock, Coffee, GraduationCap, Info, X } from 'lucide-react';
// Local
import { FormActions } from '../../../../../shared/components/FormLayout';
import { PersonCoffeeAttendance, canMarkCoffeeAttendance } from '../../../../../shared/domain/cafeSchedule';
import { formatDate, todayKey } from '../../../../../shared/domain/dates';
import { classInviteMessage } from '../../../../../shared/domain/whatsapp';
import { Person } from '../../../model/types';
import { Hint } from '../../../components/Hint';
import { StageNote } from '../styles/CoffeeStagePanel';
import { StepBody } from '../styles';
import { StageCard } from './StageCard';
import { WhatsAppMessageBox } from './WhatsAppMessageBox';

interface ICoffeeStagePanelProps {
  person: Person;
  attendance: PersonCoffeeAttendance | null;
  loading: boolean;
  hasCohort: boolean | null;
  onMarkAttended: () => Promise<void>;
  onMarkNotAttended: () => Promise<void>;
  onDeclined: () => Promise<void>;
  onNoResponse: () => Promise<void>;
  onClassInviteSent: () => Promise<void>;
}

export function CoffeeStagePanel({
  person,
  attendance,
  loading,
  hasCohort,
  onMarkAttended,
  onMarkNotAttended,
  onDeclined,
  onNoResponse,
  onClassInviteSent,
}: ICoffeeStagePanelProps) {
  if (loading) return <Skeleton $h="80px" />;

  const inviteSummary = {
    icon: GraduationCap,
    title: attendance ? `Compareceu ao café de ${formatDate(attendance.eventDate)}` : 'Compareceu ao café',
    text: 'Convide a pessoa para a próxima turma de Integração.',
  };

  if (!attendance) {
    return (
      <StageCard
        title="Café de boas-vindas"
        summary={{
          icon: Coffee,
          title: 'Sem café agendado',
          text: 'Assim que houver um café, a pessoa entra na lista automaticamente.',
        }}
      />
    );
  }

  if (!attendance.attended && !canMarkCoffeeAttendance(attendance.eventDate, todayKey())) {
    return (
      <StageCard
        title="Café de boas-vindas"
        summary={{ icon: Coffee, title: formatDate(attendance.eventDate), text: 'Aguardando participação' }}
      >
        <StageNote>
          <Info size={16} aria-hidden="true" />
          <Hint>A presença só pode ser marcada a partir do dia do café.</Hint>
        </StageNote>
      </StageCard>
    );
  }

  if (!attendance.attended) {
    return (
      <StageCard
        title="Registrar presença"
        summary={{ icon: Coffee, title: formatDate(attendance.eventDate), text: 'Marque se a pessoa compareceu ao café.' }}
      >
        <FormActions>
          <Button variant="secondary" onClick={onMarkNotAttended}>
            <X size={16} />
            Não compareceu
          </Button>
          <Button variant="primary" onClick={onMarkAttended}>
            <Check size={16} />
            Compareceu
          </Button>
        </FormActions>
      </StageCard>
    );
  }

  if (hasCohort === false) {
    return (
      <StageCard title="Convidar para a turma" summary={inviteSummary}>
        <InfoBox variant="warning">
          A próxima turma de Integração ainda não foi aberta. Peça ao Administrador Geral ou ao administrador para abrir antes de convidar.
        </InfoBox>
      </StageCard>
    );
  }

  return (
    <StageCard title="Convidar para a turma" summary={inviteSummary}>
      <WhatsAppMessageBox
        person={person}
        defaultMessage={classInviteMessage(person.name)}
        buttonLabel="Convidar p/ turma"
        rows={12}
        bare
        onOpen={onClassInviteSent}
      />
      <StepBody>
        <Typography type="label">Resposta ao convite</Typography>
        <FormActions>
          <Button variant="secondary" onClick={onNoResponse}>
            <Clock size={16} />
            Não respondeu
          </Button>
          <Button variant="secondary" onClick={onDeclined}>
            <X size={16} />
            Recusou
          </Button>
        </FormActions>
      </StepBody>
    </StageCard>
  );
}
