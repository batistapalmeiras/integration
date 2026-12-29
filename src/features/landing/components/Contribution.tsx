// React
import { useState } from 'react';
// Libs
import { Button } from 'bp-kit';
// Local
import offering from '../../../assets/landing/offering.jpg';
import { BANK_HOLDER, BANK_LINES, CONTRIBUTION_TEXT, PIX_KEY } from '../model/constants';
import { SiteSection } from '../model/enums';
import { Column, Columns, Container, Panel, Paragraph, Photo, Section, Subtitle, Title } from '../styles';
import { Generosity } from '../styles/Contribution';

export function Contribution() {
  const [copied, setCopied] = useState(false);

  const copyPixKey = async () => {
    await navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
  };

  return (
    <Section id={SiteSection.Contribute}>
      <Container>
        <Columns>
          <Column data-reveal>
            <Title>Contribua</Title>
            <Paragraph>{CONTRIBUTION_TEXT}</Paragraph>
            <Generosity>generosidade</Generosity>
            <Photo src={offering} alt="Entrega de oferta durante o culto" loading="lazy" />
          </Column>
          <Column data-reveal>
            <Panel>
              <Subtitle>{BANK_HOLDER}</Subtitle>
              {BANK_LINES.map((line) => (
                <Paragraph key={line}>{line}</Paragraph>
              ))}
              <Button onClick={copyPixKey}>{copied ? 'Chave copiada' : 'Copiar chave PIX'}</Button>
            </Panel>
          </Column>
        </Columns>
      </Container>
    </Section>
  );
}
