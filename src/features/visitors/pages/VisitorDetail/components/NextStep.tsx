// Libs
import { useAuthCtx } from 'bp-kit';
// Local
import { useRole } from '../../../../access';
import { VisitorActions } from '../../../hooks/useActions';
import { useCoffeeStage } from '../../../hooks/useCoffeeStage';
import { useContactStage } from '../../../hooks/useContactStage';
import { useIntegrationStage } from '../../../hooks/useIntegrationStage';
import { VisitorProfileState } from '../../../hooks/useProfile';
import { hasRole, INTEGRATION_TEAM_ROLES, TEACHING_ROLES, UserRole } from '../../../../../shared/types/enums';
import { ContactAttemptFormValues } from '../../../model/schemas';
import { CoffeeStagePanel } from './CoffeeStagePanel';
import { ContactStagePanel } from './ContactStagePanel';
import { IntegrationStagePanel } from './IntegrationStagePanel';
import { LastContactCard } from './LastContactCard';
import { MembershipPendingStagePanel } from './MembershipPendingStagePanel';
import { ArchivedNotice, WaitingNotice } from './StatusNotice';

interface INextStepProps {
  profile: VisitorProfileState;
  actions: VisitorActions;
  onContactRegistered: () => void;
}

export function NextStep({ profile, actions, onContactRegistered }: INextStepProps) {
  const { user } = useAuthCtx();
  const role = useRole();
  const { person } = profile;
  const contact = useContactStage(profile, actions);
  const coffee = useCoffeeStage(profile, actions);
  const integration = useIntegrationStage(profile, actions);

  if (!person) return null;

  const isGeneralAdmin = role === UserRole.GeneralAdmin;
  const canManage = hasRole(role, INTEGRATION_TEAM_ROLES);
  const canRecordAttendance = hasRole(role, TEACHING_ROLES);

  const handleRegisterContact = async (values: ContactAttemptFormValues) => {
    await contact.registerContactAttempt(values);
    onContactRegistered();
  };

  const waitingFor = () => {
    switch (person.status) {
      case 'initial_contact':
      case 'retry_contact':
      case 'welcome_coffee':
      case 'pending_signup':
        return canManage ? null : 'a equipe de integração';
      case 'integration':
        return canRecordAttendance ? null : 'os professores';
      case 'membership_pending':
        return isGeneralAdmin ? null : 'o Administrador Geral';
      default:
        return null;
    }
  };

  const waiting = waitingFor();

  return (
    <>
      {person.status === 'archived' && (
        <ArchivedNotice canReactivate={canManage} onReactivate={actions.reactivate} />
      )}

      {waiting && <WaitingNotice who={waiting} />}

      {canManage && person.status !== 'archived' && contact.lastAttempt && (
        <LastContactCard result={contact.lastAttempt.result} onSave={contact.editLastContactAttempt} />
      )}

      {canManage && (person.status === 'initial_contact' || person.status === 'retry_contact') && (
        <ContactStagePanel
          person={person}
          volunteerName={user?.name ?? ''}
          hasCoffeeEvent={contact.hasCoffeeEvent}
          onRegisterContact={handleRegisterContact}
          onWhatsAppOpened={contact.markWhatsAppOpened}
        />
      )}

      {canManage && (person.status === 'welcome_coffee' || person.status === 'pending_signup') && (
        <CoffeeStagePanel
          person={person}
          attendance={coffee.coffeeAttendance}
          loading={coffee.coffeeLoading}
          hasCohort={coffee.hasCohort}
          onMarkAttended={coffee.markAttended}
          onMarkNotAttended={coffee.markNotAttended}
          onDeclined={coffee.markInviteDeclined}
          onNoResponse={coffee.markInviteNoResponse}
          onClassInviteSent={coffee.markClassInviteSent}
        />
      )}

      {canRecordAttendance && person.status === 'integration' && (
        <IntegrationStagePanel
          person={person}
          integrationClass={integration.integrationClass}
          loading={integration.integrationLoading}
          canRecordAttendance={canRecordAttendance}
          onToggle={integration.toggleClassAttendance}
          onMembershipInterestSent={integration.markMembershipInterestSent}
        />
      )}

      {isGeneralAdmin && person.status === 'membership_pending' && (
        <MembershipPendingStagePanel person={person} />
      )}
    </>
  );
}
