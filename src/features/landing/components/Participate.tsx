// Libs
import { Link } from 'react-router-dom';
// Local
import { SitePage, sitePath } from '../../../routes/paths';
import { BANK_LINK_TEXT, PARTICIPATIONS } from '../model/constants';
import { Container, Paragraph, Section, TextLink, Title } from '../styles';
import { Block, Blocks, Copy, Media } from '../styles/Participate';

export function Participate() {
  const renderParagraph = (paragraph: string) => {
    const [before, after] = paragraph.split(BANK_LINK_TEXT);
    if (after === undefined) return paragraph;

    return (
      <>
        {before}
        <TextLink as={Link} to={sitePath(SitePage.Contribute)}>
          {BANK_LINK_TEXT}
        </TextLink>
        {after}
      </>
    );
  };

  return (
    <Section>
      <Container>
        <Blocks>
          {PARTICIPATIONS.map(({ title, anchor, photo, photoAlt, paragraphs }, index) => (
            <Block key={title} id={anchor} $reversed={index % 2 === 0} data-reveal>
              <Copy>
                <Title>{title}</Title>
                {paragraphs.map((paragraph) => (
                  <Paragraph key={paragraph}>{renderParagraph(paragraph)}</Paragraph>
                ))}
              </Copy>
              <Media>
                <img src={photo} alt={photoAlt} loading="lazy" />
              </Media>
            </Block>
          ))}
        </Blocks>
      </Container>
    </Section>
  );
}
