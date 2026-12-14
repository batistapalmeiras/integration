// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Empty, Pagination, Skeleton, text } from 'bp-kit';
import { Plus } from 'lucide-react';
// Components
import { AddButton } from '../../../../shared/components/AddButton';
import { ArrowSwitcher, SwitcherActionRow } from '../../../../shared/components/ArrowSwitcher';
import { PaginationWrap } from '../../../../shared/components/ListLayout';
import { OptionsMenuButton, ScheduleMenu } from '../../../../shared/components/OptionsMenu';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PeopleCount } from '../../../../shared/components/PeopleCount';
// Local
import { formatDate, todayKey } from '../../../../shared/domain/dates';
import { AppRoute } from '../../../../routes/paths';
import { AttendeeList } from '../../components/AttendeeList';
import { useBoard } from '../../hooks/useBoard';
import { useDialogs } from '../../hooks/useDialogs';
import { useEnrollment } from '../../hooks/useEnrollment';
import { useEventActions } from '../../hooks/useEventActions';
import { usePermissions } from '../../hooks/usePermissions';
import { usePresenceActions } from '../../hooks/usePresenceActions';

export function CoffeePage() {
  const navigate = useNavigate();

  const board = useBoard();
  const { canPlan, canMark, canEnrollNow } = usePermissions(board.event);

  const {
    menuOpen,
    openMenu,
    closeMenu,
    openCreateModal,
    openEditModal,
    openEnrollModal,
    confirmCanceled,
    markPresence,
    openChangePresence,
    modal,
    toast,
  } = useDialogs({
    board,
    eventActions: useEventActions(board),
    presenceActions: usePresenceActions(board),
    enrollment: useEnrollment(board),
  });

  const {
    events,
    canCreateEvent,
    event,
    selectedEventId,
    selectEvent,
    attendees,
    totalCount,
    loading,
    error,
    page,
    totalPages,
    setPage,
  } = board;

  const eventIndex = events.findIndex((e) => e.id === selectedEventId);

  const openProfile = (personId: string) => navigate(`${AppRoute.Visitors}/${personId}`);

  return (
    <div>
      <PageHeader title="Café" />

      {!loading && !error && !event && (
        <SwitcherActionRow>
          <OptionsMenuButton label="Opções do café" onClick={openMenu} />
        </SwitcherActionRow>
      )}

      {loading && <Skeleton $h="240px" />}

      {!loading && error && <Empty title={text.feedback.loadError} description={error} />}

      {!loading && !error && !event && (
        <Empty
          title="Nenhum café agendado"
          description={canPlan ? 'Agende o próximo café pelas opções (⋯).' : 'Aguarde o próximo café ser agendado.'}
        />
      )}

      {!loading && !error && event && (
        <>
          <ArrowSwitcher
            title={formatDate(event.event_date).slice(0, 5)}
            caption={event.event_date === todayKey() ? 'Hoje' : undefined}
            previousLabel="Café anterior"
            nextLabel="Próximo café"
            onPrevious={eventIndex > 0 ? () => selectEvent(events[eventIndex - 1].id) : undefined}
            onNext={eventIndex < events.length - 1 ? () => selectEvent(events[eventIndex + 1].id) : undefined}
            action={<OptionsMenuButton label="Opções do café" onClick={openMenu} />}
          />

          <PeopleCount count={totalCount} />

          {totalCount === 0 && (
            <Empty title="Ninguém convidado ainda" description="Visitantes que aceitaram o convite aparecerão aqui." />
          )}

          {totalCount > 0 && (
            <AttendeeList
              attendees={attendees}
              canPlan={canPlan}
              canMark={canMark}
              onOpenProfile={openProfile}
              onCancel={confirmCanceled}
              onMark={markPresence}
              onChangePresence={openChangePresence}
            />
          )}

          {totalPages > 1 && (
            <PaginationWrap>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
            </PaginationWrap>
          )}

          {canEnrollNow && (
            <AddButton type="button" onClick={openEnrollModal}>
              <Plus size={18} />
              Adicionar pessoa
            </AddButton>
          )}
        </>
      )}

      {menuOpen && (
        <ScheduleMenu
          title="Café de Boas-vindas"
          createLabel="Café"
          createBlockedHint="Encerre um café antes de criar outro — só é possível ter 2 ao mesmo tempo."
          canCreate={canCreateEvent}
          historyPath={AppRoute.CoffeeHistory}
          onCreate={openCreateModal}
          onEdit={event ? openEditModal : undefined}
          onClose={closeMenu}
        />
      )}

      {modal}
      {toast}
    </div>
  );
}
