import { useTranslation } from 'react-i18next';
import { SectionReveal } from '../ui/SectionReveal';

export function Problem() {
  const { t } = useTranslation();
  const items = t('problem.items', { returnObjects: true }) as string[];

  return (
    <SectionReveal id="problem" className="relative bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-red-400">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500/20 text-red-400" aria-hidden>!</span>
              {t('problem.label')}
            </p>
            <h2 className="text-3xl font-bold uppercase leading-tight text-white sm:text-4xl">
              {t('problem.headline1')}
              <br />
              <span className="text-gold">{t('problem.headline2')}</span>
            </h2>
            <p className="mt-6 text-white/80">
              {t('problem.intro')}
            </p>
            <ul className="mt-8 space-y-3" role="list">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl bg-white/5 px-4 py-3 text-white/90"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400"
                    aria-hidden
                  >
                    ✕
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-center">
            <div className="problem-solution-card rounded-2xl border border-gold/20 bg-gradient-to-br from-surface-light to-surface p-6 shadow-card-glow sm:p-8">
              <div className="mb-4 text-4xl" aria-hidden>🔥</div>
              <h3 className="text-xl font-bold text-white">
                {t('problem.solutionTitle')}
              </h3>
              <p className="mt-3 text-white/80">
                {t('problem.solutionDesc')}
              </p>
              <blockquote className="mt-6 border-l-4 border-gold pl-4 italic text-white/90">
                "{t('problem.quote')}"
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
