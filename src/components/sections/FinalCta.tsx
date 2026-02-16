import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

const CheckIcon = () => (
  <svg className="h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export function FinalCta() {
  const { t } = useTranslation();
  const openPaymentModal = useAppStore((s) => s.openPaymentModal);
  const reduced = useReducedMotion();
  const benefits = t('finalCta.benefits', { returnObjects: true }) as string[];

  return (
    <section className="relative overflow-hidden bg-black py-16 dark:bg-black sm:py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent" aria-hidden />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border-2 border-gold/30 bg-surface-light/80 p-8 shadow-gold-lg sm:p-12">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            🔥 {t('finalCta.headline')}
          </h2>
          <p className="mt-4 text-lg text-white/85">{t('finalCta.subline')}</p>
          <ul className="mt-8 space-y-3 text-left" role="list">
            {benefits.map((b, i) => (
              <li key={i} className="flex items-center gap-3 text-white/90">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-gold/50 bg-gold/10">
                  <CheckIcon />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <motion.button
            type="button"
            onClick={() => openPaymentModal('masters', 12999)}
            initial={reduced ? false : { opacity: 1 }}
            animate={
              reduced
                ? {}
                : {
                    boxShadow: [
                      '0 0 30px rgba(212, 175, 55, 0.25)',
                      '0 0 50px rgba(212, 175, 55, 0.4)',
                      '0 0 30px rgba(212, 175, 55, 0.25)',
                    ],
                  }
            }
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-10 w-full max-w-md mx-auto rounded-xl bg-gold px-8 py-5 text-lg font-bold uppercase tracking-wide text-black shadow-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {t('finalCta.cta')}
          </motion.button>
        </div>
      </div>
    </section>
  );
}
