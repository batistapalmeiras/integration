// React
import { useState } from 'react';
// Libs
import { useModal } from 'bp-kit';
// Components
import { EnrollPersonModal } from '../../../shared/components/EnrollPersonModal';
// Local
import { useUpcomingCoffeeEventDate } from '../../../shared/queries/reference';
import { CreateCohortModal } from '../components/CreateCohortModal';
import { EditCohortModal } from '../components/EditCohortModal';
import { CohortBoardState } from './useBoard';
import { useActions } from './useActions';
import { useEnrollment } from './useEnrollment';

interface IUseDialogsProps {
  board: CohortBoardState;
  actions: ReturnType<typeof useActions>;
  enrollment: ReturnType<typeof useEnrollment>;
}

export function useDialogs({ board, actions, enrollment }: IUseDialogsProps) {
  const { cohort, lessons } = board;
  const [menuOpen, setMenuOpen] = useState(false);
  const { open, close, modal } = useModal('drawer');
  const minCohortDate = useUpcomingCoffeeEventDate().data ?? null;

  const openCreateModal = () =>
    open(<CreateCohortModal close={close} onCreate={actions.createCohort} minDate={minCohortDate} />);

  const openEditModal = () =>
    open(
      <EditCohortModal
        lessons={lessons}
        close={close}
        onSave={actions.updateLessonDates}
        onCloseCohort={actions.closeCohort}
      />,
    );

  const openEnrollModal = () =>
    cohort &&
    open(
      <EnrollPersonModal
        title="Adicionar pessoa à turma"
        loadCandidates={() => enrollment.loadEnrollablePeople(cohort.id)}
        close={close}
        onEnroll={enrollment.enrollPerson}
      />,
    );

  return {
    menuOpen,
    openMenu: () => setMenuOpen(true),
    closeMenu: () => setMenuOpen(false),
    openCreateModal,
    openEditModal,
    openEnrollModal,
    modal,
  };
}
