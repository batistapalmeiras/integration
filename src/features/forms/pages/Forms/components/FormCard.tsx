// React
import { KeyboardEvent } from 'react';
// Libs
import { IconButton } from 'bp-kit';
import { CalendarDays, Link2 } from 'lucide-react';
// Local
import { formatDate } from '../../../../../shared/domain/dates';
import { activeOfferings } from '../../../model/forms';
import { confirmedResponses, sumSeats, waitlistResponses } from '../../../model/responses';
import { CardFooter, MetaItem, MetaList } from '../styles/FormCard';
import { ClickableCard, CardTitle, CardTop, FooterRow, KindTag, Metric, ProgressFill, ProgressTrack } from '../../../styles/index';
import { FormDefinition, FormResponse, FormStatus } from '../../../model/types';
import { FormStatusPill } from '../../../components/FormStatusPill';

interface IFormCardProps {
  form: FormDefinition;
  typeName: string;
  responses: FormResponse[];
  status: FormStatus;
  onOpen: () => void;
  onCopyLink: () => void;
}

function periodLabel(form: FormDefinition): string {
  return `${formatDate(form.startDate)} a ${formatDate(form.endDate)}`;
}

export function FormCard({ form, typeName, responses, status, onOpen, onCopyLink }: IFormCardProps) {
  const confirmed = confirmedResponses(responses);
  const seats = sumSeats(confirmed);
  const waiting = sumSeats(waitlistResponses(responses));
  const full = form.spots !== null && seats >= form.spots;
  const withOfferings = form.offerings.length > 0;
  const offeringsCount = activeOfferings(form).length;

  return (
    <ClickableCard
      $hoverable
      role="link"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event: KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Enter') onOpen();
      }}
    >
      <CardTop>
        <KindTag>{typeName}</KindTag>
        <FormStatusPill status={status} />
      </CardTop>
      <CardTitle>{form.title}</CardTitle>
      <MetaList>
        <MetaItem>
          <CalendarDays size={14} />
          {periodLabel(form)}
        </MetaItem>
      </MetaList>
      <CardFooter>
        {withOfferings && (
          <FooterRow>
            <Metric>
              <strong>{offeringsCount}</strong> {offeringsCount === 1 ? 'curso' : 'cursos'}
            </Metric>
            {waiting > 0 && <Metric>{waiting} na espera</Metric>}
          </FooterRow>
        )}
        {form.spots !== null && (
          <>
            <FooterRow>
              <Metric>
                <strong>{form.spots}</strong> vagas
              </Metric>
              {waiting > 0 && <Metric>{waiting} na espera</Metric>}
            </FooterRow>
            <ProgressTrack>
              <ProgressFill $ratio={seats / form.spots} $full={full} />
            </ProgressTrack>
          </>
        )}
        <FooterRow>
          <Metric>
            <strong>{seats}</strong> inscrições
          </Metric>
          <IconButton
            icon={<Link2 size={14} />}
            variant="secondary"
            size="sm"
            onClick={(event) => {
              event.stopPropagation();
              onCopyLink();
            }}
          >
            Copiar link
          </IconButton>
        </FooterRow>
      </CardFooter>
    </ClickableCard>
  );
}
