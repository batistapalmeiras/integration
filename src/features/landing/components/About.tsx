// Local
import congregation from '../../../assets/landing/congregation.jpg';
import pastor from '../../../assets/landing/pastor.jpg';
import {
  HISTORY_PARAGRAPHS,
  PASTOR_ANCHOR,
  PASTOR_EMAIL,
  PASTOR_PARAGRAPHS,
  PURPOSE_HIGHLIGHT,
  STATEMENTS,
} from '../model/constants';
import { SiteSection } from '../model/enums';
import { Column, Columns, Container, Grid, Panel, Paragraph, Photo, Section, Subtitle, TextLink, Title } from '../styles';
import { Highlight, Pastor } from '../styles/About';

export function About() {
  return (
    <Section id={SiteSection.About} $soft>
      <Container>
        <Columns>
          <Column data-reveal>
            <Title>Nossa História</Title>
            {HISTORY_PARAGRAPHS.map((paragraph) => (
              <Paragraph key={paragraph}>{paragraph}</Paragraph>
            ))}
          </Column>
          <Column data-reveal>
            <Photo src={congregation} alt="Igreja reunida em oração" loading="lazy" />
          </Column>
        </Columns>
        <Grid>
          {STATEMENTS.map(({ title, text }) => (
            <Panel key={title} data-reveal>
              <Subtitle>{title}</Subtitle>
              <Paragraph>{text}</Paragraph>
            </Panel>
          ))}
        </Grid>
        <Highlight data-reveal>{PURPOSE_HIGHLIGHT}</Highlight>
        <Pastor id={PASTOR_ANCHOR} data-reveal>
          <Photo src={pastor} alt="Pastor Ismael Aredes" loading="lazy" />
          <Column>
            <Subtitle>Pastor Ismael Aredes</Subtitle>
            {PASTOR_PARAGRAPHS.map((paragraph) => (
              <Paragraph key={paragraph}>{paragraph}</Paragraph>
            ))}
            <TextLink href={`mailto:${PASTOR_EMAIL}`}>{PASTOR_EMAIL}</TextLink>
          </Column>
        </Pastor>
      </Container>
    </Section>
  );
}
