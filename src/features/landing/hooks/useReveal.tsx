// React
import { useEffect, useRef } from 'react';
// Local
import { REVEAL_DURATION_MS, REVEAL_MAX_STEPS, REVEAL_OFFSET, REVEAL_STAGGER_MS } from '../model/constants';

export function useReveal<Element extends HTMLElement>() {
  const ref = useRef<Element>(null);

  useEffect(() => {
    const root = ref.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!root || reduced || !('IntersectionObserver' in window)) return undefined;

    const order = new Map<HTMLElement, number>();

    root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
      const siblings = Array.from(element.parentElement?.children ?? []);
      order.set(element, Math.min(siblings.indexOf(element), REVEAL_MAX_STEPS));
      element.style.opacity = '0';
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }) => {
            const element = target as HTMLElement;
            observer.unobserve(element);
            element.style.opacity = '';

            element.animate(
              [
                { opacity: 0, transform: `translateY(${REVEAL_OFFSET})` },
                { opacity: 1, transform: 'none' },
              ],
              {
                duration: REVEAL_DURATION_MS,
                delay: (order.get(element) ?? 0) * REVEAL_STAGGER_MS,
                easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
                fill: 'backwards',
              },
            );
          });
      },
      { rootMargin: '0px 0px -10% 0px' },
    );

    order.forEach((_, element) => observer.observe(element));

    return () => {
      observer.disconnect();

      order.forEach((_, element) => {
        element.style.opacity = '';
      });
    };
  }, []);

  return ref;
}
