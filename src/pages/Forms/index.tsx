// React
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, Empty } from 'bp-kit';
import { Plus } from 'lucide-react';
// Components
import { PageHeader } from '../../components/PageHeader';
// Local
import { todayKey } from '../../domain/dates';
import { AppRoute, formPath } from '../../routes/paths';
import { FormCard } from './components/FormCard';
import { formStatus, responsesOf, typeOf } from './domain';
import { useCopyLink } from './hooks/useCopyLink';
import { useForms } from './hooks/useForms';
import { CardGrid } from './styles';

export function FormsPage() {
  const navigate = useNavigate();
  const { types, forms, responses } = useForms();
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
