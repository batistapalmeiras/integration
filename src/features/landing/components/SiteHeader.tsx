// Local
import logo from '../../../assets/palmeiras-horizontal-verde.png';
import { useSectionScroll } from '../hooks/useSectionScroll';
import { NAV_LINKS } from '../model/constants';
import { Bar, Header, Nav } from '../styles/SiteHeader';

export function SiteHeader() {
  const scrollTo = useSectionScroll();

  return (
    <Header>
      <Bar>
        <img src={logo} alt="Igreja Batista Palmeiras" />
        <Nav aria-label="Seções">
          {NAV_LINKS.map(({ section, label }) => (
            <a key={section} href={`#${section}`} onClick={scrollTo(section)}>
              {label}
            </a>
          ))}
        </Nav>
      </Bar>
    </Header>
  );
}
