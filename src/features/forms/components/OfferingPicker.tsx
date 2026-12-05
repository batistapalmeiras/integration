// Libs
import { BaseInput, Checkbox, formatCurrency } from 'bp-kit';
// Local
import { activeOfferings } from '../model/forms';
import { offeringResponses, offeringsTotal, sumSeats, confirmedResponses } from '../model/responses';
import { CheckList, Muted } from '../styles/index';
import { OfferingTotal, OfferingText } from '../styles/OfferingPicker';
import { FormDefinition, FormOffering, FormResponse } from '../model/types';

interface IOfferingPickerProps {
  form: FormDefinition;
  responses: FormResponse[];
  selected: string[];
  error?: string;
  onChange: (selected: string[]) => void;
}

function availability(offering: FormOffering, responses: FormResponse[]): string {
  if (offering.spots === null) return '';
  const taken = sumSeats(confirmedResponses(offeringResponses(responses, offering.id)));
  const left = Math.max(offering.spots - taken, 0);
  return left === 0 ? 'Lista de espera' : `${left} ${left === 1 ? 'vaga livre' : 'vagas livres'}`;
}

export function OfferingPicker({ form, responses, selected, error, onChange }: IOfferingPickerProps) {
  const toggle = (id: string) => onChange(selected.includes(id) ? selected.filter((item) => item !== id) : [...selected, id]);
  const total = offeringsTotal(form, selected);

  return (
    <BaseInput label="Cursos" error={error}>
      <CheckList>
        {activeOfferings(form).map((offering) => (
          <Checkbox
            key={offering.id}
            checked={selected.includes(offering.id)}
            onChange={() => toggle(offering.id)}
            label={
              <OfferingText>
                <span>{offering.name}</span>
                <Muted>
                  {[offering.price === null ? '' : formatCurrency(offering.price), availability(offering, responses)]
                    .filter(Boolean)
                    .join(' · ')}
                </Muted>
              </OfferingText>
            }
          />
        ))}
      </CheckList>
      {selected.length > 0 && <OfferingTotal>Total: {formatCurrency(total)}</OfferingTotal>}
    </BaseInput>
  );
}
