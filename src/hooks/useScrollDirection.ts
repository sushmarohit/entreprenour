import { useState, useEffect } from 'react';

export type ScrollDirection = 'up' | 'down' | null;

/**
 * Tracks scroll direction. Returns 'up' | 'down' when user scrolls, null initially.
 */
export function useScrollDirection(threshold = 8): ScrollDirection {
  const [direction, setDirection] = useState<ScrollDirection>(null);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) >= threshold) {
          setDirection(delta > 0 ? 'down' : 'up');
        }
        setLastY(y);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastY, threshold]);

  return direction;
}
