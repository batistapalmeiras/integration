// Libs
import { formatCurrency, Typography } from 'bp-kit';
// Local
import { offeringsTotal } from '../../../model/responses';
import { Notice } from '../styles/index';
import { OfferingResults } from '../styles/DoneStep';
import { FormDefinition, FormResponse } from '../../../model/types';

interface IDoneStepProps {
  form: FormDefinition;
  responses: FormResponse[];
  position: (response: FormResponse) => number;
}

function offeringName(form: FormDefinition, response: FormResponse): string {
  return form.offerings.find((offering) => offering.id === response.offeringId)?.name ?? form.title;
}

export function DoneStep({ form, responses, position }: IDoneStepProps) {
  const [first] = responses;
  const [firstName] = first.person.name.split(' ');
  const waiting = responses.filter((response) => response.status === 'waitlist');
  const confirmed = responses.filter((response) => response.status === 'confirmed');

  if (form.offerings.length > 0) {
    const total = offeringsTotal(form, confirmed.map((response) => response.offeringId ?? ''));
    return (
      <Notice $tone={waiting.length > 0 && confirmed.length === 0 ? 'warning' : 'success'}>
        <Typography type="h5">Tudo certo, {firstName}!</Typography>
        <OfferingResults>
          {responses.map((response) => (
            <li key={response.id}>
              <strong>{offeringName(form, response)}</strong>
              {response.status === 'confirmed'
                ? ': inscrição confirmada'
                : `: lista de espera, ${position(response)}ª na fila`}
            </li>
          ))}
        </OfferingResults>
        {first.partnerName && <Typography type="p">{first.partnerName} também foi incluído(a).</Typography>}
        {confirmed.length > 0 && <Typography type="p">Total dos cursos confirmados: {formatCurrency(total)}.</Typography>}
      </Notice>
    );
  }

  if (first.status === 'waitlist') {
    return (
      <Notice $tone="warning">
        <Typography type="h5">Você entrou na lista de espera</Typography>
        <Typography type="p">
          {firstName}, as vagas de {form.title} acabaram. Sua posição na fila é a {position(first)}ª. Avisaremos se uma
          vaga abrir.
        </Typography>
      </Notice>
    );
  }

  return (
    <Notice $tone="success">
      <Typography type="h5">Tudo certo, {firstName}!</Typography>
      <Typography type="p">
        {form.spots === null ? 'Sua resposta' : 'Sua inscrição'} em {form.title} foi registrada.
        {first.partnerName && ` ${first.partnerName} também foi incluído(a).`}
      </Typography>
    </Notice>
  );
}
