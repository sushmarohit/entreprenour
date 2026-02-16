import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function Hero() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.25]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden bg-black pt-24 pb-16 dark:bg-black"
      aria-labelledby="hero-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-radial from-gold/5 via-transparent to-transparent"
        aria-hidden
      />
      <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
      <div className="absolute bottom-1/4 left-0 h-64 w-64 rounded-full bg-gold/5 blur-3xl" aria-hidden />

      <motion.div
        style={reduced ? undefined : { y: heroY, opacity: heroOpacity }}
        className="relative mx-auto max-w-4xl px-4 pt-12 text-center sm:px-6 lg:px-8"
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex rounded-full border border-gold/50 bg-black/50 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-gold"
        >
          • {t('hero.badge')}
        </motion.div>

        <motion.h1
          id="hero-heading"
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl font-bold uppercase leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
        >
          {t('hero.headline1')}
          <br />
          <span className="font-display text-gold">{t('hero.headline2')}</span>
        </motion.h1>

        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-6 text-lg text-white/90 sm:text-xl"
        >
          {t('hero.tagline')}
        </motion.p>

        <motion.p
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-4 max-w-2xl mx-auto text-base text-white/80"
        >
          <span className="font-semibold text-white">{t('hero.subline1')}</span>
          <br />
          {t('hero.subline2')}
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={() => scrollTo('pricing')}
            className="group relative w-full max-w-xs rounded-xl bg-gold px-8 py-4 text-base font-bold uppercase tracking-wide text-black shadow-gold transition hover:shadow-gold-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
          >
            <span className="relative z-10">{t('hero.ctaPrimary')}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollTo('skills')}
            className="w-full max-w-xs rounded-xl border-2 border-gold bg-transparent px-8 py-4 text-base font-bold uppercase tracking-wide text-gold transition hover:bg-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:w-auto"
          >
            {t('hero.ctaSecondary')}
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}
