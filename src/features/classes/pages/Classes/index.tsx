// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Empty, Skeleton, text } from 'bp-kit';
import { Plus } from 'lucide-react';
// Components
import { AddButton } from '../../../../shared/components/AddButton';
import { SwitcherActionRow } from '../../../../shared/components/ArrowSwitcher';
import { OptionsMenuButton, ScheduleMenu } from '../../../../shared/components/OptionsMenu';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { PeopleCount } from '../../../../shared/components/PeopleCount';
// Local
import { AppRoute } from '../../../../routes/paths';
import { CohortSwitcher } from '../../components/CohortSwitcher';
import { LessonAttendanceList } from '../../components/LessonAttendanceList';
import { useActions } from '../../hooks/useActions';
import { useBoard } from '../../hooks/useBoard';
import { useDialogs } from '../../hooks/useDialogs';
import { useEnrollment } from '../../hooks/useEnrollment';
import { usePermissions } from '../../hooks/usePermissions';
import { useLessonAttendance } from '../../hooks/useLessonAttendance';

export function ClassesPage() {
  const navigate = useNavigate();

  const board = useBoard();
  const { canManage, canEnrollNow } = usePermissions(board);
  const { toggleAttendance } = useLessonAttendance(board);

  const { menuOpen, openMenu, closeMenu, openCreateModal, openEditModal, openEnrollModal, modal } = useDialogs({
    board,
    actions: useActions(board),
    enrollment: useEnrollment(board),
  });

  const { cohorts, cohort, selectedCohortId, selectCohort, canCreateCohort, lessons, enrollments, totalCount, loading, error } =
    board;

  return (
    <div>
      <PageHeader title="Turma de Integração" />

      {!loading && !error && cohort && (
        <CohortSwitcher
          cohorts={cohorts}
          selectedCohortId={selectedCohortId}
          canManage={canManage}
          onSelect={selectCohort}
          onOpenMenu={openMenu}
        />
      )}

      {!loading && !error && !cohort && canManage && (
        <SwitcherActionRow>
          <OptionsMenuButton label="Opções da turma" onClick={openMenu} />
        </SwitcherActionRow>
      )}

      {loading && <Skeleton $h="240px" />}

      {!loading && error && <Empty title={text.feedback.loadError} description={error} />}

      {!loading && !error && !cohort && (
        <Empty
          title="Nenhuma turma ativa"
          description={
            canManage ? 'Abra a próxima turma pelas opções (⋯).' : 'Aguarde o administrador abrir a próxima turma.'
          }
        />
      )}

      {!loading && !error && cohort && (
        <LessonAttendanceList
          key={cohort.id}
          lessons={lessons}
          rows={enrollments}
          onToggle={toggleAttendance}
          onOpen={(personId) => navigate(`${AppRoute.Visitors}/${personId}`)}
          summary={<PeopleCount count={totalCount} />}
          empty={
            <Empty title="Ninguém matriculado ainda" description="Pessoas convidadas na tela de Café aparecerão aqui." />
          }
        />
      )}

      {!loading && !error && canEnrollNow && (
        <AddButton type="button" onClick={openEnrollModal}>
          <Plus size={18} />
          Adicionar pessoa
        </AddButton>
      )}

      {menuOpen && (
        <ScheduleMenu
          title="Turma de Integração"
          createLabel="Turma"
          createBlockedHint="Encerre uma turma antes de abrir outra — só é possível ter 2 ao mesmo tempo."
          canCreate={canCreateCohort}
          historyPath={AppRoute.ClassesHistory}
          onCreate={openCreateModal}
          onEdit={cohort ? openEditModal : undefined}
          onClose={closeMenu}
        />
      )}

      {modal}
    </div>
  );
}
