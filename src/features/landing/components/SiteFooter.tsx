// Local
import logo from '../../../assets/palmeiras-horizontal-verde.png';
import { FOOTER_ADDRESS, FOOTER_SLOGAN } from '../model/constants';
import { Muted, Subtitle } from '../styles';
import { Footer } from '../styles/SiteFooter';

export function SiteFooter() {
  return (
    <Footer>
      <img src={logo} alt="" />
      <div>
        <Subtitle as="strong">{FOOTER_SLOGAN}</Subtitle>
        <Muted>{FOOTER_ADDRESS}</Muted>
      </div>
    </Footer>
  );
}
