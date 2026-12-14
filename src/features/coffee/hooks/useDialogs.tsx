// React
import { useState } from 'react';
// Libs
import { useModal, useToast } from 'bp-kit';
import { XCircle } from 'lucide-react';
// Components
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
import { EnrollPersonModal } from '../../../shared/components/EnrollPersonModal';
// Local
import { errorMessage } from '../../../shared/lib/queryCache';
import { ChangePresenceModal } from '../components/ChangePresenceModal';
import { CreateEventModal } from '../components/CreateEventModal';
import { PresenceChoice, AttendeeRow  } from '../model/types';
import { CoffeeBoardState } from './useBoard';
import { useEnrollment } from './useEnrollment';
import { useEventActions } from './useEventActions';
import { usePresenceActions } from './usePresenceActions';

interface IUseDialogsProps {
  board: CoffeeBoardState;
  eventActions: ReturnType<typeof useEventActions>;
  presenceActions: ReturnType<typeof usePresenceActions>;
  enrollment: ReturnType<typeof useEnrollment>;
}

export function useDialogs({ board, eventActions, presenceActions, enrollment }: IUseDialogsProps) {
  const { event, selectedEventId } = board;
  const [menuOpen, setMenuOpen] = useState(false);
  const { open, close, modal } = useModal('drawer');
  const { show: showToast, toast } = useToast();

  const showError = (error: unknown) => showToast(errorMessage(error) ?? 'Não foi possível salvar a presença.');

  const openCreateModal = () => open(<CreateEventModal close={close} onCreate={eventActions.createEvent} />);

  const openEditModal = () =>
    event &&
    open(
      <CreateEventModal
        close={close}
        onCreate={eventActions.updateEvent}
        onDelete={eventActions.deleteSelectedEvent}
        initialDate={event.event_date}
      />,
    );

  const openEnrollModal = () =>
    selectedEventId &&
    open(
      <EnrollPersonModal
        title="Adicionar pessoa ao café"
        loadCandidates={() => enrollment.loadEnrollablePeople(selectedEventId)}
        close={close}
        onEnroll={enrollment.enrollPerson}
      />,
    );

  const confirmCanceled = (personId: string, personName: string) =>
    open(
      <ConfirmDialog
        title={`Cancelar presença de ${personName}?`}
        message="A pessoa avisou que não vem mais e será arquivada. Isso pode ser revertido depois, reativando o cadastro dela em Visitantes."
        confirmLabel="Cancelar"
        icon={<XCircle size={16} />}
        onConfirm={async () => {
          await presenceActions.markCanceled(personId);
          close();
        }}
        onClose={close}
      />,
    );

  const markPresence = async (attendance: AttendeeRow, presence: PresenceChoice) => {
    if (presence === attendance.presence) return;

    try {
      await presenceActions.setPresence(attendance, presence);
    } catch (error) {
      showError(error);
      return;
    }

    showToast(`${attendance.person.name}: ${presence === 'came' ? 'veio' : 'faltou'}`, {
      label: 'Desfazer',
      onClick: () => presenceActions.undoPresence(attendance, presence).catch(showError),
    });
  };

  const openChangePresence = (attendance: AttendeeRow) =>
    open(
      <ChangePresenceModal
        attendance={attendance}
        close={close}
        onMark={markPresence}
        onClear={(row) => presenceActions.clearPresence(row).catch(showError)}
      />,
    );

  return {
    menuOpen,
    openMenu: () => setMenuOpen(true),
    closeMenu: () => setMenuOpen(false),
    openCreateModal,
    openEditModal,
    openEnrollModal,
    confirmCanceled,
    markPresence,
    openChangePresence,
    modal,
    toast,
  };
}
