// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button } from 'bp-kit';
import { Check, UserCheck } from 'lucide-react';
// Components
import { FormActions } from '../../../../../shared/components/FormLayout';
// Local
import { isDirectSignup } from '../../../../../shared/domain/origin';
import { Person } from '../../../model/types';
import { confirmMemberPath } from '../../../../../routes/paths';
import { StageCard } from './StageCard';

interface IMembershipPendingStagePanelProps {
  person: Person;
}

export function MembershipPendingStagePanel({ person }: IMembershipPendingStagePanelProps) {
  const navigate = useNavigate();

  return (
    <StageCard
      title="Confirmar como membro"
      summary={{
        icon: UserCheck,
        title: isDirectSignup(person.origin) ? 'Preencheu a Ficha de Interesse do Conselho' : 'Concluiu as 4 aulas',
        text: 'Aguardando a confirmação como membro.',
      }}
    >
      <FormActions>
        <Button variant="primary" onClick={() => navigate(confirmMemberPath(person.id))}>
          <Check size={16} />
          Confirmar como membro
        </Button>
      </FormActions>
    </StageCard>
  );
}
