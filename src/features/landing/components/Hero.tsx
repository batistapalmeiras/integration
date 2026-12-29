// Local
import worship from '../../../assets/landing/worship.jpg';
import { HEADLINE } from '../model/constants';
import { SiteSection } from '../model/enums';
import { Banner, Frame, Headline } from '../styles/Hero';

export function Hero() {
  return (
    <Banner id={SiteSection.Home}>
      <img src={worship} alt="Momento de louvor no culto" />
      <Frame data-reveal>
        <Headline>
          <span>{HEADLINE[0]}</span> <strong>{HEADLINE[1]}</strong>
        </Headline>
      </Frame>
    </Banner>
  );
}
