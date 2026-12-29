// Local
import { Contact } from './Contact';
import { Hero } from './Hero';
import { Intro } from './Intro';
import { ServiceInfo } from './ServiceInfo';

export function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <ServiceInfo />
      <Contact />
    </>
  );
}
