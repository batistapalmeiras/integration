// React
import { useState } from 'react';
import { useParams } from 'react-router-dom';
// Libs
import { Empty } from 'bp-kit';
// Components
import { PageHeader } from '../../../../shared/components/PageHeader';
// Local
import { emptyForm } from '../../model/forms';
import { FormDefinition } from '../../model/types';
import { useStore } from '../../hooks/useStore';
import { FormEditor } from './components/FormEditor';
import { TypeStep } from './components/TypeStep';

export function FormEditorPage() {
  const { slug } = useParams();
  const { types, forms } = useStore();
  const [draft, setDraft] = useState<FormDefinition | null>(null);
  const existing = forms.find((form) => form.slug === slug);

  if (slug && !existing) {
    return (
      <div>
        <PageHeader title="Editar formulário" back />
        <Empty title="Formulário não encontrado" description="Ele pode ter sido excluído." />
      </div>
    );
  }

  const initial = existing ?? draft;

  if (!initial) {
    return (
      <div>
        <PageHeader title="Novo formulário" back />
        {types.length === 0 ? (
          <Empty title="Nenhum tipo de formulário" description="Crie um tipo antes, em Tipos." />
        ) : (
          <TypeStep types={types} onPick={(type) => setDraft(emptyForm(type))} />
        )}
      </div>
    );
  }

  return (
    <div>
      <PageHeader title={existing ? 'Editar formulário' : 'Novo formulário'} back />
      <FormEditor key={initial.id} initial={initial} />
    </div>
  );
}
