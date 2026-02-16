import { useTranslation } from 'react-i18next';
import { SectionReveal } from '../ui/SectionReveal';

export function Results() {
  const { t } = useTranslation();
  const items = t('results.items', { returnObjects: true }) as string[];

  return (
    <SectionReveal className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
          {t('results.headline1')}{' '}
          <span className="text-gold">{t('results.headline2')}</span>{' '}
          {t('results.headline3')}
        </h2>
        <div className="mx-auto mt-8 flex max-w-md justify-center" aria-hidden>
          <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold/50 bg-gold/5" />
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-gold/20 bg-surface-light/80 px-6 py-6 text-center shadow-card-glow"
            >
              <span className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gold/20 text-sm font-bold text-gold">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="font-medium text-white">{item}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-lg text-gold">
          {t('results.tagline')}
        </p>
      </div>
    </SectionReveal>
  );
}
