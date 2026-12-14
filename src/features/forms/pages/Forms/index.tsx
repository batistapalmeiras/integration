// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, Empty } from 'bp-kit';
import { Plus } from 'lucide-react';
// Components
import { PageHeader } from '../../../../shared/components/PageHeader';
// Local
import { todayKey } from '../../../../shared/domain/dates';
import { AppRoute, formPath } from '../../../../routes/paths';
import { formStatus, typeOf } from '../../model/forms';
import { responsesOf } from '../../model/responses';
import { useCopyLink } from '../../hooks/useCopyLink';
import { useStore } from '../../hooks/useStore';
import { CardGrid } from '../../styles/index';
import { FormCard } from './components/FormCard';

export function FormsPage() {
  const navigate = useNavigate();
  const { types, forms, responses } = useStore();
  const { copyLink, toast } = useCopyLink();

  const today = todayKey();
  const visible = forms.map((form) => ({ form, status: formStatus(form, today) }));

  return (
    <div>
      <PageHeader
        title="Formulários"
        back
        action={
          <Button variant="secondary" onClick={() => navigate(AppRoute.NewForm)}>
            <Plus size={16} />
            Formulário
          </Button>
        }
      />

      {visible.length === 0 ? (
        <Empty title="Nenhum formulário aqui" description="Crie um novo pelo botão acima." />
      ) : (
        <CardGrid>
          {visible.map(({ form, status }) => (
            <FormCard
              key={form.id}
              form={form}
              typeName={typeOf(types, form.typeId)?.name ?? ''}
              status={status}
              responses={responsesOf(responses, form.id)}
              onOpen={() => navigate(formPath(form.slug))}
              onCopyLink={() => copyLink(form)}
            />
          ))}
        </CardGrid>
      )}
      {toast}
    </div>
  );
}
