// React
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// Libs
import { Button, Empty, RawSelect, RawTextarea, Switch } from 'bp-kit';
// Components
import { Panel, PanelTitle } from '../../../../shared/components/Panel';
import { PageHeader } from '../../../../shared/components/PageHeader';
// Local
import { AppRoute } from '../../../../routes/paths';
import { OfferingsEditor } from '../../components/OfferingsEditor';
import { QuestionsEditor } from '../../components/QuestionsEditor';
import { TextField } from '../../components/TextField';
import { emptyOffering, emptyType } from '../../model/forms';
import { hasErrors, validateType } from '../../model/validation';
import { PRICE_MODE_LABELS } from '../../model/constants';
import { useStore } from '../../hooks/useStore';
import { EditorActions, EditorMain, SectionHeading, SectionHint } from '../../styles/index';
import { FormType, PriceMode, TypeErrors } from '../../model/types';

const PRICE_MODES: PriceMode[] = ['none', 'optional', 'required'];

function TypeEditor({ initial }: { initial: FormType }) {
  const navigate = useNavigate();
  const { saveType } = useStore();
  const [type, setType] = useState(initial);
  const [errors, setErrors] = useState<TypeErrors>({ fields: {} });

  const patch = (changes: Partial<FormType>) => setType((previous) => ({ ...previous, ...changes }));

  const save = () => {
    const next = validateType(type);
    setErrors(next);
    if (hasErrors(next)) return;
    saveType({ ...type, name: type.name.trim() });
    navigate(AppRoute.FormTypes, { replace: true });
  };

  return (
    <EditorMain>
      <Panel>
        <SectionHeading>
          <PanelTitle>Detalhes</PanelTitle>
          <SectionHint>Mudar um tipo não altera os formulários que já foram criados com ele.</SectionHint>
        </SectionHeading>
        <TextField
          label="Nome do tipo"
          type="text"
          value={type.name}
          placeholder="Ex.: Confraternização"
          error={errors.name}
          onChange={(name) => patch({ name })}
        />
        <TextField
          label="Título padrão do formulário"
          type="text"
          value={type.title}
          placeholder="Ex.: Confraternização de fim de ano"
          onChange={(title) => patch({ title })}
        />
        <RawTextarea
          label="Descrição padrão"
          rows={3}
          value={type.description}
          onChange={(e) => patch({ description: e.target.value })}
        />
        <Switch
          label="Tem cursos para escolher, cada um com vagas, lista de espera e valor"
          checked={type.withOfferings}
          onChange={(e) =>
            patch(
              e.target.checked
                ? { withOfferings: true, withSpots: false, priceMode: 'none', offerings: type.offerings.length > 0 ? type.offerings : [emptyOffering()] }
                : { withOfferings: false },
            )
          }
        />
        {!type.withOfferings && (
          <>
            <Switch
              label="Tem limite de vagas e lista de espera"
              checked={type.withSpots}
              onChange={(e) => patch({ withSpots: e.target.checked })}
            />
            <RawSelect
              label="Valor (informativo, sem pagamento)"
              value={type.priceMode}
              onChange={(e) => patch({ priceMode: e.target.value as PriceMode })}
            >
              {PRICE_MODES.map((mode) => (
                <option key={mode} value={mode}>
                  {PRICE_MODE_LABELS[mode]}
                </option>
              ))}
            </RawSelect>
          </>
        )}
        <Switch
          label="Permite incluir o cônjuge na mesma resposta"
          checked={type.allowPartner}
          onChange={(e) => patch({ allowPartner: e.target.checked })}
        />
      </Panel>
      {type.withOfferings && (
        <Panel>
          <SectionHeading>
            <PanelTitle>Cursos da igreja</PanelTitle>
            <SectionHint>
              Todo formulário deste tipo já começa com estes cursos. Em cada formulário o pastor marca os que aparecem.
            </SectionHint>
          </SectionHeading>
          <OfferingsEditor
            offerings={type.offerings}
            error={errors.offerings}
            onChange={(offerings) => patch({ offerings })}
          />
        </Panel>
      )}
      <Panel>
        <SectionHeading>
          <PanelTitle>Perguntas padrão</PanelTitle>
          <SectionHint>Todo formulário criado com este tipo começa com estas perguntas.</SectionHint>
        </SectionHeading>
        <QuestionsEditor fields={type.fields} errors={errors.fields} onChange={(fields) => patch({ fields })} />
      </Panel>
      <EditorActions>
        <Button type="button" variant="primary" onClick={save}>
          Salvar tipo
        </Button>
      </EditorActions>
    </EditorMain>
  );
}

export function FormTypeEditorPage() {
  const { typeId } = useParams();
  const { types } = useStore();
  const [draft] = useState(emptyType);
  const existing = types.find((type) => type.id === typeId);

  if (typeId && !existing) {
    return (
      <div>
        <PageHeader title="Editar tipo" back />
        <Empty title="Tipo não encontrado" description="Ele pode ter sido excluído." />
      </div>
    );
  }

  const initial = existing ?? draft;

  return (
    <div>
      <PageHeader title={existing ? 'Editar tipo' : 'Novo tipo'} back />
      <TypeEditor key={initial.id} initial={initial} />
    </div>
  );
}
