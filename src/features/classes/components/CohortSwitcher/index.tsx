// Components
import { ArrowSwitcher } from '../../../../shared/components/ArrowSwitcher';
import { OptionsMenuButton } from '../../../../shared/components/OptionsMenu';
// Local
import { Cohort } from '../../model/types';

interface ICohortSwitcherProps {
  cohorts: Cohort[];
  selectedCohortId: string | null;
  canManage: boolean;
  onSelect: (cohortId: string) => void;
  onOpenMenu: () => void;
}

export function CohortSwitcher({ cohorts, selectedCohortId, canManage, onSelect, onOpenMenu }: ICohortSwitcherProps) {
  const index = cohorts.findIndex((cohort) => cohort.id === selectedCohortId);
  const current = cohorts[index];

  if (!current) return null;

  return (
    <ArrowSwitcher
      title={current.name}
      previousLabel="Turma anterior"
      nextLabel="Próxima turma"
      onPrevious={index > 0 ? () => onSelect(cohorts[index - 1].id) : undefined}
      onNext={index < cohorts.length - 1 ? () => onSelect(cohorts[index + 1].id) : undefined}
      action={canManage && <OptionsMenuButton label="Opções da turma" onClick={onOpenMenu} />}
    />
  );
}
