// React
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// Libs
import { Button, RawTextarea, SegmentedControl, Switch, theme, useMediaQuery } from 'bp-kit';
// Components
import { Panel, PanelTitle } from '../../../../../shared/components/Panel';
import { HeaderAction } from '../../../../../shared/components/SectionShell/headerAction';
// Local
import { useWindowScrolled } from '../../../../../shared/lib/useScrolled';
import { formPath } from '../../../../../routes/paths';
import { OfferingsEditor } from '../../../components/OfferingsEditor';
import { QuestionsEditor } from '../../../components/QuestionsEditor';
import { TextField } from '../../../components/TextField';
import { answerList } from '../../../model/responses';
import { hasErrors, validateForm } from '../../../model/validation';
import { typeOf } from '../../../model/forms';
import { useStore } from '../../../hooks/useStore';
import { EditorActions, EditorMain, SectionHeading, SectionHint } from '../../../styles/index';
import { EditorLayout, EditorRoot, PreviewColumn, TwoColumns } from '../styles/FormEditor';
import { FormDefinition, FormErrors, FormField } from '../../../model/types';
import { FormPreview } from './FormPreview';

type View = 'edit' | 'preview';

const VIEW_OPTIONS: { value: View; label: string }[] = [
  { value: 'edit', label: 'Editar' },
  { value: 'preview', label: 'Pré-visualizar' },
];

interface IFormEditorProps {
  initial: FormDefinition;
}

export function FormEditor({ initial }: IFormEditorProps) {
  const navigate = useNavigate();
  const { types, responses, saveForm } = useStore();
  const wide = useMediaQuery(theme.media.aboveTablet);
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<FormErrors>({ fields: {} });
  const [view, setView] = useState<View>('edit');
  const scrolled = useWindowScrolled();

  const type = typeOf(types, form.typeId);

  const patch = (changes: Partial<FormDefinition>) => setForm((previous) => ({ ...previous, ...changes }));

  const answeredCount = (field: FormField) =>
    responses.filter((response) => response.formId === form.id && answerList(response.answers[field.id]).length > 0)
      .length;

  const save = () => {
    const next = validateForm(form, type);
    setErrors(next);

    if (hasErrors(next)) {
      setView('edit');
      return;
    }

    const saved = saveForm(form);
    navigate(formPath(saved.slug), { replace: true });
  };

  const showEditor = wide || view === 'edit';
  const showPreview = wide || view === 'preview';

  return (
    <EditorRoot>
      {!wide && scrolled && (
        <HeaderAction>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setView(view === 'edit' ? 'preview' : 'edit')}
          >
            {view === 'edit' ? 'Pré-visualizar' : 'Editar'}
          </Button>
        </HeaderAction>
      )}
      {!wide && <SegmentedControl value={view} onChange={setView} options={VIEW_OPTIONS} tone="primary" />}
      <EditorLayout>
        {showEditor && (
          <EditorMain>
            <Panel>
              <SectionHeading>
                <PanelTitle>Detalhes</PanelTitle>
                <SectionHint>O link só aceita respostas dentro do período escolhido.</SectionHint>
              </SectionHeading>
              <TextField
                label="Título"
                type="text"
                value={form.title}
                placeholder="Ex.: Batismo de 28/11"
                error={errors.title}
                onChange={(title) => patch({ title })}
              />
              <RawTextarea
                label="Descrição (opcional)"
                rows={3}
                value={form.description}
                onChange={(e) => patch({ description: e.target.value })}
              />
              <TwoColumns>
                <TextField
                  label="Início"
                  type="date"
                  value={form.startDate}
                  onChange={(startDate) => patch({ startDate })}
                />
                <TextField
                  label="Fim"
                  type="date"
                  value={form.endDate}
                  error={errors.dates}
                  onChange={(endDate) => patch({ endDate })}
                />
              </TwoColumns>
              <TwoColumns>
                {type?.withSpots && (
                  <TextField
                    label="Vagas"
                    type="number"
                    min={1}
                    value={form.spots ?? ''}
                    error={errors.spots}
                    onChange={(value) => patch({ spots: value === '' ? null : Number(value) })}
                  />
                )}
                {type && type.priceMode !== 'none' && (
                  <TextField
                    label={type.priceMode === 'required' ? 'Valor em reais' : 'Valor em reais (opcional)'}
                    error={errors.price}
                    type="number"
                    min={0}
                    step="0.01"
                    value={form.price ?? ''}
                    onChange={(value) => patch({ price: value === '' ? null : Number(value) })}
                  />
                )}
              </TwoColumns>
              <Switch
                label="Permitir incluir o cônjuge na mesma resposta"
                checked={form.allowPartner}
                onChange={(e) => patch({ allowPartner: e.target.checked })}
              />
            </Panel>

            {type?.withOfferings && (
              <Panel>
                <SectionHeading>
                  <PanelTitle>Cursos</PanelTitle>
                  <SectionHint>
                    Os cursos da igreja já vêm preenchidos. Marque os que aparecem no formulário. Cada curso tem as suas
                    vagas, a sua lista de espera e o seu valor.
                  </SectionHint>
                </SectionHeading>
                <OfferingsEditor
                  offerings={form.offerings}
                  error={errors.offerings}
                  selectable
                  onChange={(offerings) => patch({ offerings })}
                />
              </Panel>
            )}

            <EditorMain>
              <SectionHeading>
                <PanelTitle>Perguntas</PanelTitle>
                <SectionHint>
                  Nome, telefone e CPF já são pedidos para identificar quem responde. Pergunte só o que faltar.
                </SectionHint>
              </SectionHeading>
              <QuestionsEditor
                fields={form.fields}
                errors={errors.fields}
                answeredCount={answeredCount}
                onChange={(fields) => patch({ fields })}
              />
            </EditorMain>

            <EditorActions>
              <Button type="button" variant="primary" onClick={save}>
                {initial.slug ? 'Salvar alterações' : 'Publicar'}
              </Button>
            </EditorActions>
          </EditorMain>
        )}
        {showPreview && (
          <PreviewColumn>
            <FormPreview form={form} />
          </PreviewColumn>
        )}
      </EditorLayout>
    </EditorRoot>
  );
}
