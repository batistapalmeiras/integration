// Components
import { NotFound } from '../../../../shared/components/NotFound';
// Local
import { AppRoute } from '../../../../routes/paths';

export function VisitorNotFound({ error }: { error: string | null }) {
  return (
    <NotFound
      title="Cadastro não encontrado"
      description={error ?? ''}
      backTo={AppRoute.Visitors}
      backLabel="Voltar para visitantes"
    />
  );
}
