import { useTranslation } from 'react-i18next';
import { SectionReveal } from '../ui/SectionReveal';

const SparkleIcon = () => (
  <svg className="h-5 w-5 text-gold" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export function Differentiator() {
  const { t } = useTranslation();
  const items = t('differentiator.items', { returnObjects: true }) as string[];

  return (
    <SectionReveal className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/5 px-3 py-1.5 text-sm text-gold">
              <SparkleIcon />
              {t('differentiator.label')}
            </div>
            <h2 className="text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
              {t('differentiator.headline1')}
              <br />
              <span className="text-gold">{t('differentiator.headline2')}</span>
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-xl border border-gold/10 bg-surface-light/80 p-4 transition hover:border-gold/30"
              >
                <SparkleIcon />
                <span className="text-white/90">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
