// Libs
import { Card, Typography } from 'bp-kit';
// Local
import { choiceTotals } from '../../../model/responses';
import { isChoiceField } from '../../../model/fields';
import { BarRow, SummarySection } from '../styles/SummaryPanel';
import { ProgressFill, ProgressTrack } from '../../../styles/index';
import { SummaryGrid } from '../styles/index';
import { FormDefinition, FormResponse } from '../../../model/types';

interface ISummaryPanelProps {
  form: FormDefinition;
  responses: FormResponse[];
  titled?: boolean;
}

export function SummaryPanel({ form, responses, titled = false }: ISummaryPanelProps) {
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
