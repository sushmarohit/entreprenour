import { useTranslation } from 'react-i18next';
import { SectionReveal } from '../ui/SectionReveal';

export function RealSkills() {
  const { t } = useTranslation();

  return (
    <SectionReveal className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/20 bg-surface-light/50 p-8 shadow-card-glow sm:p-12">
          <div
            className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10"
            aria-hidden
          >
            <svg className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            {t('realSkills.headline')}
          </h2>
          <p className="mt-6 text-white/85">
            {t('realSkills.body')}
          </p>
        </div>
      </div>
    </SectionReveal>
  );
}
