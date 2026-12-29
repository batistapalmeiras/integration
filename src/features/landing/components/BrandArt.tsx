// Local
import seal from '../../../assets/SeloBrancoVetor.png';
import { Art, Aside, Backdrop, Line, SlantedWord, Word, Words } from '../styles/BrandArt';

export function BrandArt() {
  return (
    <Backdrop>
      <Art data-reveal>
        <img src={seal} alt="Selo Igreja Batista Palmeiras" />
        <Words>
          <Line $alignEnd>
            <Aside $alignEnd>{'Amar a Deus\nAcolher as pessoas\nServir à cidade'}</Aside>
            <Word>Amar</Word>
          </Line>
          <SlantedWord>Acolher</SlantedWord>
          <Line>
            <Word>Servir</Word>
            <Aside>{'Mais que\numa igreja,\numa família.'}</Aside>
          </Line>
        </Words>
      </Art>
    </Backdrop>
  );
}
