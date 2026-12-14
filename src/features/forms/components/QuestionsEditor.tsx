// Libs
import { Button, useModal } from 'bp-kit';
import { Plus } from 'lucide-react';
// Local
import { moveItem, newField } from '../model/fields';
import { FieldList } from '../styles/QuestionsEditor';
import { FormField } from '../model/types';
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog';
import { FieldEditor } from './FieldEditor';
import { FieldTypePicker } from './FieldTypePicker';

interface IQuestionsEditorProps {
  fields: FormField[];
  errors: Record<string, string>;
  onChange: (fields: FormField[]) => void;
  answeredCount?: (field: FormField) => number;
}

export function QuestionsEditor({ fields, errors, onChange, answeredCount }: IQuestionsEditorProps) {
  const { open, close, modal } = useModal('drawer');

  const replaceField = (field: FormField) => onChange(fields.map((item) => (item.id === field.id ? field : item)));

  const addField = (field: FormField) => {
    close();
    onChange([...fields, field]);
  };

  const removeField = (field: FormField) => {
    const remove = () => {
      close();
      onChange(fields.filter((item) => item.id !== field.id));
    };

    const answered = answeredCount?.(field) ?? 0;

    if (answered === 0) {
      remove();
      return;
    }

    open(
      <ConfirmDialog
        title="Remover esta pergunta?"
        message={`Ela tem ${answered} ${answered === 1 ? 'resposta, que será apagada' : 'respostas, que serão apagadas'} ao salvar.`}
        confirmLabel="Remover pergunta"
        onConfirm={remove}
        onClose={close}
      />,
    );
  };

  return (
    <>
      <FieldList>
        {fields.map((field, index) => (
          <FieldEditor
            key={field.id}
            field={field}
            index={index}
            count={fields.length}
            error={errors[field.id]}
            onChange={replaceField}
            onMove={(direction) => onChange(moveItem(fields, index, direction))}
            onRemove={() => removeField(field)}
          />
        ))}
      </FieldList>
      <Button
        type="button"
        variant="secondary"
        onClick={() => open(<FieldTypePicker onPick={(type) => addField(newField(type))} onClose={close} />)}
      >
        <Plus size={16} />
        Adicionar pergunta
      </Button>
      {modal}
    </>
  );
}
