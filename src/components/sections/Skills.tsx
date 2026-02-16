import { useTranslation } from 'react-i18next';
import { SectionReveal } from '../ui/SectionReveal';

const SKILL_ICON = (
  <svg className="h-5 w-5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

export function Skills() {
  const { t } = useTranslation();
  const items = t('skills.items', { returnObjects: true }) as string[];

  return (
    <SectionReveal id="skills" className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gold">
          {t('skills.curriculum')}
        </p>
        <h2 className="text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
          {t('skills.headline1')}{' '}
          <span className="text-gold">{t('skills.headline2')}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-white/80">
          {t('skills.subline')}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((skill, i) => (
            <div
              key={i}
              className="group flex items-center gap-3 rounded-xl border border-gold/10 bg-surface-light/80 px-4 py-4 transition hover:border-gold/30 hover:shadow-gold"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/10">
                {SKILL_ICON}
              </span>
              <span className="font-medium text-white">{skill}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-gold/90">{t('skills.andMore')}</p>
      </div>
    </SectionReveal>
  );
}
