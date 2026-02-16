import { useScroll, useTransform, useSpring } from 'framer-motion';

/**
 * Returns motion values for scroll-linked effects (e.g. header opacity, hero parallax).
 * scrollYProgress: 0 at top, 1 at bottom of page.
 */
export function useScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const headerOpacity = useTransform(smoothProgress, [0, 0.15], [0.85, 1]);
  const heroY = useTransform(smoothProgress, [0, 0.4], [0, 80]);
  const heroOpacity = useTransform(smoothProgress, [0, 0.35], [1, 0.4]);

  return { scrollYProgress, smoothProgress, headerOpacity, heroY, heroOpacity };
}
