// Local
import worship from '../../../assets/landing/worship.jpg';
import { HEADLINE } from '../model/constants';
import { Banner, Heading } from '../styles/Hero';
import { BrandArt } from './BrandArt';

export function Hero() {
  return (
    <Banner>
      <img src={worship} alt="Momento de louvor no culto" />
      <Heading>{HEADLINE.join(' ')}</Heading>
      <BrandArt />
    </Banner>
  );
}
