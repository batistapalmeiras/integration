// Libs
import { CalendarDays, Mail, MapPin } from 'lucide-react';
// Local
import { ADDRESS, CHURCH_EMAIL, SERVICE_TIMES, WELCOME } from '../model/constants';
import { Container, Grid, Section, Subtitle, TextLink } from '../styles';
import { InfoCard, InfoIcon, Lines, Welcome } from '../styles/ServiceInfo';

export function ServiceInfo() {
  return (
    <Section>
      <Container>
        <Grid>
          <InfoCard data-reveal>
            <InfoIcon>
              <CalendarDays size={24} aria-hidden="true" />
            </InfoIcon>
            <Subtitle>Cultos</Subtitle>
            <Lines>{SERVICE_TIMES.join('\n')}</Lines>
          </InfoCard>
          <InfoCard data-reveal>
            <InfoIcon>
              <MapPin size={24} aria-hidden="true" />
            </InfoIcon>
            <Subtitle>Onde?</Subtitle>
            <Lines>{ADDRESS.join('\n')}</Lines>
          </InfoCard>
          <InfoCard data-reveal>
            <InfoIcon>
              <Mail size={24} aria-hidden="true" />
            </InfoIcon>
            <Subtitle>Contato</Subtitle>
            <TextLink href={`mailto:${CHURCH_EMAIL}`}>{CHURCH_EMAIL}</TextLink>
          </InfoCard>
        </Grid>
        <Welcome data-reveal>{WELCOME}</Welcome>
      </Container>
    </Section>
  );
}
