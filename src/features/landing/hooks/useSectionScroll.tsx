// React
import { MouseEvent } from 'react';

export function useSectionScroll() {
  return (target: string) => (event: MouseEvent) => {
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.getElementById(target)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };
}
