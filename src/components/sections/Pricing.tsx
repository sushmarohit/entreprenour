import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

const LEARNERS_PRICE = 5999;
const MASTERS_PRICE = 12999;
const LEARNERS_ORIGINAL = 10999;
const MASTERS_ORIGINAL = 20999;

const CheckIcon = () => (
  <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export function Pricing() {
  const { t } = useTranslation();
  const openPaymentModal = useAppStore((s) => s.openPaymentModal);
  const reduced = useReducedMotion();

  const learnersFeatures = t('pricing.learnersFeatures', { returnObjects: true }) as string[];
  const mastersFeatures = t('pricing.mastersFeatures', { returnObjects: true }) as string[];

  const cardVariants = reduced
    ? undefined
    : {
        rest: { scale: 1 as const },
        hover: { scale: 1.02 as const },
      };

  return (
    <section id="pricing" className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-white/80">{t('pricing.subline')}</p>
        <h2 className="mt-2 text-center text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
          {t('pricing.headline1')}{' '}
          <span className="text-gold">{t('pricing.headline2')}</span>
        </h2>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Learner's Pack */}
          <motion.div
            variants={cardVariants}
            initial="rest"
            whileHover="hover"
            className="relative rounded-2xl border border-gold/20 bg-surface-light/80 p-6 shadow-card-glow sm:p-8"
          >
            <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase text-white/80">
              <span className="text-gold">⭐</span> {t('pricing.starter')}
            </div>
            <h3 className="text-2xl font-bold text-white">{t('pricing.learnersPack')}</h3>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-lg text-white/60 line-through">₹{LEARNERS_ORIGINAL.toLocaleString('en-IN')}</span>
              <span className="text-2xl font-bold text-gold">₹{LEARNERS_PRICE.toLocaleString('en-IN')}</span>
            </div>
            <p className="mt-3 text-white/80">{t('pricing.learnersDesc')}</p>
            <ul className="mt-6 space-y-2" role="list">
              {learnersFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-white/90">
                  <CheckIcon />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openPaymentModal('learners', LEARNERS_PRICE)}
              className="mt-8 w-full rounded-xl border-2 border-gold bg-transparent py-4 font-semibold uppercase text-gold transition hover:bg-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {t('pricing.unlockLearners')} →
            </button>
          </motion.div>

          {/* Master's Pack - Highlighted */}
          <motion.div
            variants={cardVariants}
            initial="rest"
            whileHover="hover"
            className="relative rounded-2xl border-2 border-gold/40 bg-surface-light/80 p-6 shadow-gold-lg sm:p-8"
          >
            <div className="absolute -right-1 -top-1 rounded-bl-lg rounded-tr-lg bg-gold px-4 py-1.5 text-xs font-bold uppercase text-black">
              {t('pricing.mostRecommended')}
            </div>
            <div className="mb-4 flex items-center gap-2 text-sm font-medium uppercase text-white/80">
              <span className="text-gold">👑</span> {t('pricing.elite')}
            </div>
            <h3 className="text-2xl font-bold text-white">{t('pricing.mastersPack')}</h3>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-lg text-white/60 line-through">₹{MASTERS_ORIGINAL.toLocaleString('en-IN')}</span>
              <span className="text-2xl font-bold text-gold">₹{MASTERS_PRICE.toLocaleString('en-IN')}</span>
            </div>
            <p className="mt-3 text-white/80">{t('pricing.mastersDesc')}</p>
            <ul className="mt-6 space-y-2" role="list">
              {mastersFeatures.map((f, i) => (
                <li key={i} className="flex items-center gap-2 text-white/90">
                  <CheckIcon />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => openPaymentModal('masters', MASTERS_PRICE)}
              className="mt-8 w-full rounded-xl bg-gold py-4 font-semibold uppercase text-black shadow-gold transition hover:shadow-gold-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {t('pricing.unlockMasters')} →
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
