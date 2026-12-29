// Libs
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
// Local
import { AppRoute, SitePage } from '../../routes/paths';
import { About } from './components/About';
import { Contribution } from './components/Contribution';
import { Home } from './components/Home';
import { Messages } from './components/Messages';
import { Participate } from './components/Participate';
import { Reveal } from './components/Reveal';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { useHashScroll } from './hooks/useHashScroll';
import { Page } from './styles';

export function LandingPage() {
  const { pathname } = useLocation();
  useHashScroll();

  return (
    <Page>
      <SiteHeader />
      <Reveal key={pathname}>
        <Routes>
          <Route index element={<Home />} />
          <Route path={SitePage.About} element={<About />} />
          <Route path={SitePage.Participate} element={<Participate />} />
          <Route path={SitePage.Messages} element={<Messages />} />
          <Route path={SitePage.Contribute} element={<Contribution />} />
          <Route path="*" element={<Navigate to={AppRoute.Site} replace />} />
        </Routes>
      </Reveal>
      <SiteFooter />
    </Page>
  );
}
