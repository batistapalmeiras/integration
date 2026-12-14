// React
import { KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, Empty, IconButton, useModal } from 'bp-kit';
import { Plus, Trash2 } from 'lucide-react';
// Components
import { ConfirmDialog } from '../../../../shared/components/ConfirmDialog';
import { PageHeader } from '../../../../shared/components/PageHeader';
import { TonePill } from '../../../../shared/components/StatusPill';
// Local
import { AppRoute, formTypePath } from '../../../../routes/paths';
import { formsUsingType } from '../../model/forms';
import { useStore } from '../../hooks/useStore';
import { CardGrid, CardTitle, CardTop, ClickableCard, FooterRow, Metric } from '../../styles/index';
import { FormType } from '../../model/types';

export function FormTypesPage() {
  const navigate = useNavigate();
  const { types, forms, removeType } = useStore();
  const { open, close, modal } = useModal('drawer');

  const confirmRemoval = (type: FormType) =>
    open(
      <ConfirmDialog
        title="Excluir este tipo?"
        message={`O tipo ${type.name} deixa de aparecer na hora de criar formulários.`}
        confirmLabel="Excluir tipo"
        onConfirm={() => {
          close();
          removeType(type.id);
        }}
        onClose={close}
      />,
    );

  return (
    <div>
      <PageHeader
        title="Tipos de formulário"
        subtitle="Cada tipo já vem com as perguntas e as regras certas"
        back
        action={
          <Button variant="secondary" onClick={() => navigate(AppRoute.NewFormType)}>
            <Plus size={16} />
            Tipo
          </Button>
        }
      />
      {types.length === 0 ? (
        <Empty title="Nenhum tipo cadastrado" description="Crie o primeiro pelo botão acima." />
      ) : (
        <CardGrid>
          {types.map((type) => {
            const used = formsUsingType(forms, type.id).length;
            return (
              <ClickableCard
                key={type.id}
                role="link"
                tabIndex={0}
                onClick={() => navigate(formTypePath(type.id))}
                onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
                  if (event.key === 'Enter') navigate(formTypePath(type.id));
                }}
              >
                <CardTop>
                  <TonePill $tone={type.withSpots ? 'warning' : 'neutral'}>
                    {type.withSpots ? 'Com vagas' : 'Sem vagas'}
                  </TonePill>
                </CardTop>
                <CardTitle>{type.name}</CardTitle>
                <FooterRow>
                  <Metric>
                    <strong>{type.fields.length}</strong> {type.fields.length === 1 ? 'pergunta' : 'perguntas'} ·{' '}
                    <strong>{used}</strong> {used === 1 ? 'formulário' : 'formulários'}
                  </Metric>
                  <IconButton
                    icon={<Trash2 size={14} />}
                    iconPosition="center"
                    variant="secondary"
                    size="sm"
                    title={used > 0 ? 'Em uso por formulários' : 'Excluir tipo'}
                    aria-label="Excluir tipo"
                    disabled={used > 0}
                    onClick={(event) => {
                      event.stopPropagation();
                      confirmRemoval(type);
                    }}
                  />
                </FooterRow>
              </ClickableCard>
            );
          })}
        </CardGrid>
      )}
      {modal}
    </div>
  );
}
