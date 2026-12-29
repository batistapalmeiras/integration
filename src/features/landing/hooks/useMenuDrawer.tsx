// React
import { useEffect } from 'react';

export function useMenuDrawer(close: () => void) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      root.style.overflow = previous;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [close]);
}
