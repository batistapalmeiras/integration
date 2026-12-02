// Libs
import { Card, Typography } from 'bp-kit';
// Local
import { choiceTotals, isChoiceField } from '../domain';
import { BarRow, ProgressFill, ProgressTrack, SummaryGrid, SummarySection } from '../styles';
import { FormDefinition, FormResponse } from '../types';

interface Props {
  form: FormDefinition;
  responses: FormResponse[];
  titled?: boolean;
}

export function SummaryPanel({ form, responses, titled = false }: Props) {
  const fields = form.fields.filter(isChoiceField);

  if (fields.length === 0) return null;

  return (
    <SummarySection>
      {titled && <Typography type="h5">Resumo das respostas</Typography>}
      <SummaryGrid>
      {fields.map((field) => {
        const totals = choiceTotals(field, responses);
        const highest = Math.max(...totals.map((total) => total.count), 1);
        return (
          <Card key={field.id}>
            <Typography type="h6">{field.label}</Typography>
            {totals.map((total) => (
              <BarRow key={total.option}>
                <span>{total.option}</span>
                <ProgressTrack>
                  <ProgressFill $ratio={total.count / highest} $full={false} />
                </ProgressTrack>
                <span>{total.count}</span>
              </BarRow>
            ))}
          </Card>
        );
      })}
      </SummaryGrid>
    </SummarySection>
  );
}
