// Libs
import { Button, Checkbox, IconButton } from 'bp-kit';
import { Plus, Trash2 } from 'lucide-react';
// Local
import { emptyOffering } from '../model/forms';
import { ErrorMessage } from '../styles/index';
import { OfferingRow, OfferingRows, OfferingToggle } from '../styles/OfferingsEditor';
import { FormOffering } from '../model/types';
import { TextField } from './TextField';

interface IOfferingsEditorProps {
  offerings: FormOffering[];
  error?: string;
  selectable?: boolean;
  onChange: (offerings: FormOffering[]) => void;
}

export function OfferingsEditor({ offerings, error, selectable = false, onChange }: IOfferingsEditorProps) {
  const replace = (offering: FormOffering) => onChange(offerings.map((item) => (item.id === offering.id ? offering : item)));

  return (
    <>
      <OfferingRows>
        {offerings.map((offering) => (
          <OfferingRow key={offering.id}>
            {selectable && (
              <OfferingToggle>
                <Checkbox
                  label="Aparece no formulário"
                  checked={offering.enabled}
                  onChange={(event) => replace({ ...offering, enabled: event.target.checked })}
                />
              </OfferingToggle>
            )}
            <TextField
              label="Curso"
              type="text"
              value={offering.name}
              placeholder="Ex.: Curso para casais"
              onChange={(name) => replace({ ...offering, name })}
            />
            <TextField
              label="Vagas"
              type="number"
              min={1}
              value={offering.spots ?? ''}
              onChange={(value) => replace({ ...offering, spots: value === '' ? null : Number(value) })}
            />
            <TextField
              label="Valor (R$)"
              type="number"
              min={0}
              step="0.01"
              value={offering.price ?? ''}
              onChange={(value) => replace({ ...offering, price: value === '' ? null : Number(value) })}
            />
            <IconButton
              icon={<Trash2 size={14} />}
              iconPosition="center"
              variant="secondary"
              size="sm"
              title="Remover curso"
              aria-label="Remover curso"
              onClick={() => onChange(offerings.filter((item) => item.id !== offering.id))}
            />
          </OfferingRow>
        ))}
      </OfferingRows>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <Button type="button" variant="secondary" onClick={() => onChange([...offerings, emptyOffering()])}>
        <Plus size={16} />
        Adicionar curso
      </Button>
    </>
  );
}
