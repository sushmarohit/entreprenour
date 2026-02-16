import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

export function StickyCta() {
  const { t } = useTranslation();
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      setVisible(mobile && window.scrollY > 300);
    };
    const onScroll = () => {
      if (window.innerWidth >= 768) return;
      setVisible(window.scrollY > 300);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', check);
    };
  }, []);

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isMobile) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'tween', duration: 0.25 }}
          className="fixed bottom-0 left-0 right-0 z-30 safe-area-pb md:hidden"
        >
          <div className="border-t border-gold/20 bg-black/95 p-3 backdrop-blur-md">
            <button
              type="button"
              onClick={scrollToPricing}
              className="w-full rounded-xl bg-gold py-4 text-base font-bold uppercase tracking-wide text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {t('nav.getStarted')}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
