// Libs
import { BaseInput, IconButton, LinkButton, Switch } from 'bp-kit';
import { ArrowDown, ArrowUp, Plus, Trash2, X } from 'lucide-react';
// Local
import { fieldTypeLabel, hasOptions } from '../model/fields';
import { ActionsRow, FieldCardHeader, FieldCardRoot, FieldTypeTag, OptionList, OptionRow } from '../styles/FieldEditor';
import { ErrorMessage } from '../styles/index';
import { FormField } from '../model/types';
import { FIELD_TYPE_ICONS } from './fieldTypeIcons';
import { TextField } from './TextField';

interface IFieldEditorProps {
  field: FormField;
  index: number;
  count: number;
  error?: string;
  onChange: (field: FormField) => void;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
}

export function FieldEditor({ field, index, count, error, onChange, onMove, onRemove }: IFieldEditorProps) {
  const Icon = FIELD_TYPE_ICONS[field.type];
  const setOptions = (options: string[]) => onChange({ ...field, options });

  return (
    <FieldCardRoot>
      <FieldCardHeader>
        <FieldTypeTag>
          <Icon size={14} />
          {fieldTypeLabel(field.type)}
        </FieldTypeTag>
        <ActionsRow>
          <IconButton
            icon={<ArrowUp size={14} />}
            iconPosition="center"
            variant="secondary"
            size="sm"
            title="Mover para cima"
            aria-label="Mover para cima"
            disabled={index === 0}
            onClick={() => onMove(-1)}
          />
          <IconButton
            icon={<ArrowDown size={14} />}
            iconPosition="center"
            variant="secondary"
            size="sm"
            title="Mover para baixo"
            aria-label="Mover para baixo"
            disabled={index === count - 1}
            onClick={() => onMove(1)}
          />
          <IconButton
            icon={<Trash2 size={14} />}
            iconPosition="center"
            variant="secondary"
            size="sm"
            title="Remover pergunta"
            aria-label="Remover pergunta"
            onClick={onRemove}
          />
        </ActionsRow>
      </FieldCardHeader>

      <TextField
        label="Pergunta"
        type="text"
        value={field.label}
        placeholder="Ex.: Você vai comparecer?"
        error={field.label.trim() === '' ? error : undefined}
        onChange={(label) => onChange({ ...field, label })}
      />

      {hasOptions(field.type) && (
        <BaseInput label="Opções">
          <OptionList>
            {field.options.map((option, optionIndex) => (
              <OptionRow key={optionIndex}>
                <TextField
                  type="text"
                  value={option}
                  placeholder={`Opção ${optionIndex + 1}`}
                  aria-label={`Opção ${optionIndex + 1}`}
                  onChange={(value) =>
                    setOptions(field.options.map((item, position) => (position === optionIndex ? value : item)))
                  }
                />
                <IconButton
                  icon={<X size={14} />}
                  iconPosition="center"
                  variant="secondary"
                  size="sm"
                  title="Remover opção"
                  aria-label="Remover opção"
                  disabled={field.options.length <= 2}
                  onClick={() => setOptions(field.options.filter((_, position) => position !== optionIndex))}
                />
              </OptionRow>
            ))}
            <LinkButton type="button" icon={<Plus size={14} />} onClick={() => setOptions([...field.options, ''])}>
              Adicionar opção
            </LinkButton>
            {error && field.label.trim() !== '' && <ErrorMessage>{error}</ErrorMessage>}
          </OptionList>
        </BaseInput>
      )}

      <Switch
        label="Resposta obrigatória"
        checked={field.required}
        onChange={(e) => onChange({ ...field, required: e.target.checked })}
      />
    </FieldCardRoot>
  );
}
