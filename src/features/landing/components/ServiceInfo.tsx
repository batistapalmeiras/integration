// Libs
import { CalendarDays, Mail, MapPin } from 'lucide-react';
// Local
import { ADDRESS, CHURCH_EMAIL, SERVICE_TIMES, WELCOME } from '../model/constants';
import { Container, Grid, Panel, Section, Subtitle, TextLink } from '../styles';
import { InfoIcon, Lines, Welcome } from '../styles/ServiceInfo';

export function ServiceInfo() {
  return (
    <Section>
      <Container>
        <Grid>
          <Panel data-reveal>
            <InfoIcon>
              <CalendarDays size={24} aria-hidden="true" />
            </InfoIcon>
            <Subtitle>Cultos</Subtitle>
            <Lines>{SERVICE_TIMES.join('\n')}</Lines>
          </Panel>
          <Panel data-reveal>
            <InfoIcon>
              <MapPin size={24} aria-hidden="true" />
            </InfoIcon>
            <Subtitle>Onde?</Subtitle>
            <Lines>{ADDRESS.join('\n')}</Lines>
          </Panel>
          <Panel data-reveal>
            <InfoIcon>
              <Mail size={24} aria-hidden="true" />
            </InfoIcon>
            <Subtitle>Contato</Subtitle>
            <TextLink href={`mailto:${CHURCH_EMAIL}`}>{CHURCH_EMAIL}</TextLink>
          </Panel>
        </Grid>
        <Welcome data-reveal>{WELCOME}</Welcome>
      </Container>
    </Section>
  );
}
