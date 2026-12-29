// Local
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Contribution } from './components/Contribution';
import { Hero } from './components/Hero';
import { Intro } from './components/Intro';
import { Messages } from './components/Messages';
import { Participate } from './components/Participate';
import { ServiceInfo } from './components/ServiceInfo';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { useReveal } from './hooks/useReveal';

export function LandingPage() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <div ref={ref}>
      <SiteHeader />
      <main>
        <Hero />
        <Intro />
        <ServiceInfo />
        <About />
        <Participate />
        <Messages />
        <Contribution />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
