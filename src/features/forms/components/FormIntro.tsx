// Libs
import { formatCurrency } from 'bp-kit';
import { CalendarDays, Tag, Users } from 'lucide-react';
// Local
import { formatDate } from '../../../shared/domain/dates';
import { Fact, FactRow, IntroText, IntroTitle } from '../styles/FormIntro';
import { FormDefinition } from '../model/types';

const UNTITLED_FORM = 'Título do formulário';

export function FormIntro({ form }: { form: FormDefinition }) {
  const hasDeadline = form.endDate !== '';

  return (
    <>
      <IntroTitle>{form.title.trim() === '' ? UNTITLED_FORM : form.title}</IntroTitle>
      {form.description.trim() !== '' && <IntroText>{form.description}</IntroText>}
      <FactRow>
        {hasDeadline && (
          <Fact>
            <CalendarDays size={14} />
            Até {formatDate(form.endDate)}
          </Fact>
        )}
        {form.price !== null && form.price > 0 && (
          <Fact $highlight>
            <Tag size={14} />
            {formatCurrency(form.price)}
          </Fact>
        )}
        {form.spots !== null && (
          <Fact>
            <Users size={14} />
            {form.spots} vagas
          </Fact>
        )}
      </FactRow>
    </>
  );
}
