// Local
import teaching from '../../../assets/landing/teaching.jpg';
import { INTRO_PARAGRAPHS, PURPOSE, SUBHEADLINE } from '../model/constants';
import { Column, Columns, Container, Paragraph, Photo, Section } from '../styles';
import { Motto, Purpose } from '../styles/Intro';

export function Intro() {
  const words = SUBHEADLINE.split(' ');
  const highlight = words.pop();

  return (
    <Section $soft>
      <Container>
        <Columns>
          <Column data-reveal>
            <Motto>
              {words.join(' ')} <em>{highlight}</em>
            </Motto>
            <Photo src={teaching} alt="Ensino da Palavra durante o culto" loading="lazy" />
          </Column>
          <Column data-reveal>
            {INTRO_PARAGRAPHS.map((paragraph) => (
              <Paragraph key={paragraph}>{paragraph}</Paragraph>
            ))}
            <Purpose>{PURPOSE.join('\n')}</Purpose>
          </Column>
        </Columns>
      </Container>
    </Section>
  );
}
