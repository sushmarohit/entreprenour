import { motion, useReducedMotion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useScrollDirectionContext } from '../../context/ScrollDirectionContext';

const variantsDown = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0 },
};

const variantsUp = {
  hidden: { opacity: 0, y: -32 },
  visible: { opacity: 1, y: 0 },
};

type SectionRevealProps = {
  children: React.ReactNode;
  id?: string;
  className?: string;
  delay?: number;
};

export function SectionReveal({
  children,
  id,
  className = '',
  delay = 0,
}: SectionRevealProps) {
  const reduced = useReducedMotion();
  const direction = useScrollDirectionContext();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px', amount: 0.2 });

  const variants = direction === 'up' ? variantsUp : variantsDown;

  return (
    <motion.section
      ref={ref}
      id={id}
      initial={reduced ? undefined : 'hidden'}
      animate={reduced ? undefined : inView ? 'visible' : 'hidden'}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      variants={reduced ? undefined : variants}
      className={className}
    >
      {children}
    </motion.section>
  );
}
