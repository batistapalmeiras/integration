// Local
import worship from '../../../assets/landing/worship.jpg';
import { HEADLINE } from '../model/constants';
import { SiteSection } from '../model/enums';
import { Banner, Heading } from '../styles/Hero';
import { BrandArt } from './BrandArt';

export function Hero() {
  return (
    <Banner id={SiteSection.Home}>
      <img src={worship} alt="Momento de louvor no culto" />
      <Heading>{HEADLINE.join(' ')}</Heading>
      <BrandArt />
    </Banner>
  );
}
