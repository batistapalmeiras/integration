// React
import { useEffect } from 'react';
// Libs
import { useLocation, useNavigationType } from 'react-router-dom';

export function useHashScroll() {
  const { key, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType === 'POP' && key !== 'default') return;

    const target = hash && document.getElementById(hash.slice(1));

    if (!target) {
      window.scrollTo(0, 0);
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }, [key, hash, navigationType]);
}
