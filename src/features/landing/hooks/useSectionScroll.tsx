// React
import { MouseEvent } from 'react';
// Local
import { SiteSection } from '../model/enums';

export function useSectionScroll() {
  return (section: SiteSection) => (event: MouseEvent) => {
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.getElementById(section)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };
}
