import { useTranslation } from 'react-i18next';
import { SectionReveal } from '../ui/SectionReveal';
import { useAppStore } from '../../store/useAppStore';

const MONTHLY_PRICE = 1999;

const BenefitIcon = () => (
  <svg className="h-5 w-5 shrink-0 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export function MonthlyQualification() {
  const { t } = useTranslation();
  const openPaymentModal = useAppStore((s) => s.openPaymentModal);
  const benefits = t('monthly.benefits', { returnObjects: true }) as string[];

  return (
    <SectionReveal id="membership" className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/20 bg-surface-light/50 p-8 shadow-card-glow sm:p-12">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
                <span aria-hidden>🔓</span> {t('monthly.badge')}
              </p>
              <h2 className="text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
                {t('monthly.headline1')}{' '}
                <span className="text-gold">{t('monthly.headline2')}</span>
              </h2>
              <p className="mt-4 text-3xl font-bold text-white">
                {t('monthly.price')}
                <span className="text-lg font-normal text-white/70">{t('monthly.perMonth')}</span>
              </p>
              <p className="mt-4 text-white/80">{t('monthly.desc')}</p>
              <button
                type="button"
                onClick={() => openPaymentModal('monthly', MONTHLY_PRICE)}
                className="mt-6 rounded-xl border-2 border-gold bg-transparent px-6 py-3 font-semibold uppercase text-gold transition hover:bg-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {t('monthly.cta')}
              </button>
            </div>
            <div>
              <p className="mb-4 flex items-center gap-2 text-sm font-bold text-white">
                <span className="text-gold">🌟</span> {t('monthly.benefitsTitle')}
              </p>
              <ul className="grid gap-3 sm:grid-cols-2" role="list">
                {benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-white/90">
                    <BenefitIcon />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-center text-sm text-white/60">{t('monthly.andMore')}</p>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
