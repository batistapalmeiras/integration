// Local
import logo from '../../../assets/palmeiras-horizontal-verde.png';
import { useSectionScroll } from '../hooks/useSectionScroll';
import {
  ADDRESS,
  CHURCH_EMAIL,
  CNPJ,
  FOOTER_CHANNELS,
  FOOTER_COLUMNS,
  FOOTER_SLOGAN,
  SERVICE_TIMES,
} from '../model/constants';
import { Container, Muted, Subtitle } from '../styles';
import { Bottom, Brand, Columns, Footer, FooterColumn } from '../styles/SiteFooter';

export function SiteFooter() {
  const scrollTo = useSectionScroll();

  return (
    <Footer>
      <Container>
        <Columns>
          {FOOTER_COLUMNS.map(({ title, links }) => (
            <FooterColumn key={title}>
              <Subtitle as="strong">{title}</Subtitle>
              {links.map(({ label, target }) => (
                <a key={label} href={`#${target}`} onClick={scrollTo(target)}>
                  {label}
                </a>
              ))}
            </FooterColumn>
          ))}
          <FooterColumn>
            <Subtitle as="strong">Mensagens</Subtitle>
            {FOOTER_CHANNELS.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </FooterColumn>
          <FooterColumn>
            <Subtitle as="strong">Visite</Subtitle>
            <span>{SERVICE_TIMES.join(' ')}</span>
            <address>{ADDRESS.join('\n')}</address>
            <a href={`mailto:${CHURCH_EMAIL}`}>{CHURCH_EMAIL}</a>
          </FooterColumn>
        </Columns>
        <Bottom>
          <Brand>
            <img src={logo} alt="" />
            <span>{FOOTER_SLOGAN}</span>
          </Brand>
          <Muted>
            © {new Date().getFullYear()} · {CNPJ}
          </Muted>
        </Bottom>
      </Container>
    </Footer>
  );
}
