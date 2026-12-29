// Local
import history from '../../../assets/landing/history.jpg';
import {
  HISTORY_PARAGRAPHS,
  PASTOR_EMAIL,
  PASTOR_PARAGRAPHS,
  PURPOSE_HIGHLIGHT,
  STATEMENTS,
} from '../model/constants';
import { SiteSection } from '../model/enums';
import { Column, Columns, Container, Grid, Panel, Paragraph, Photo, PhotoFrame, Section, Subtitle, TextLink, Title } from '../styles';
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
            <Photo src={history} alt="Pregação na Igreja Batista Palmeiras" loading="lazy" />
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
        <Pastor data-reveal>
          <PhotoFrame>Foto do pastor</PhotoFrame>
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
