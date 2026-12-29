// Local
import { useSectionScroll } from '../hooks/useSectionScroll';
import { BANK_LINK_TEXT, PARTICIPATIONS } from '../model/constants';
import { SiteSection } from '../model/enums';
import { Container, Paragraph, Section, TextLink, Title } from '../styles';
import { Block, Blocks, Copy, Media } from '../styles/Participate';

export function Participate() {
  const scrollTo = useSectionScroll();

  const renderParagraph = (paragraph: string) => {
    const [before, after] = paragraph.split(BANK_LINK_TEXT);
    if (after === undefined) return paragraph;

    return (
      <>
        {before}
        <TextLink href={`#${SiteSection.Contribute}`} onClick={scrollTo(SiteSection.Contribute)}>
          {BANK_LINK_TEXT}
        </TextLink>
        {after}
      </>
    );
  };

  return (
    <Section id={SiteSection.Participate}>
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
