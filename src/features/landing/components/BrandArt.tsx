// Local
import { Art, Aside, Line, SlantedWord, Word } from '../styles/BrandArt';

export function BrandArt() {
  return (
    <Art data-reveal>
      <Line $alignEnd>
        <Aside $alignEnd>{'Amar a Deus\nAcolher as pessoas\nServir à cidade'}</Aside>
        <Word>Amar</Word>
      </Line>
      <SlantedWord>Acolher</SlantedWord>
      <Line>
        <Word>Servir</Word>
        <Aside>{'Mais que\numa igreja,\numa família.'}</Aside>
      </Line>
    </Art>
  );
}
