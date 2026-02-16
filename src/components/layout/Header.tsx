import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { useThemeSync } from '../../hooks/useThemeSync';

export function Header() {
  useThemeSync();
  const { t } = useTranslation();
  const { theme, toggleTheme, language, setLanguage } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollY } = useScroll();
  const headerBg = useTransform(scrollY, [0, 120], ['rgba(0,0,0,0.8)', 'rgba(0,0,0,0.96)']);
  const headerShadow = useTransform(
    scrollY,
    [0, 60],
    ['0 1px 0 rgba(212,175,55,0.1)', '0 4px 20px rgba(0,0,0,0.4)']
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const navItems = [
    { id: 'problem', label: t('nav.problem') },
    { id: 'skills', label: t('nav.skills') },
    { id: 'roadmap', label: t('nav.roadmap') },
    { id: 'pricing', label: t('nav.pricing') },
    { id: 'membership', label: t('nav.membership') },
  ];

  return (
    <motion.header
      style={
        theme === 'dark'
          ? { backgroundColor: headerBg, boxShadow: headerShadow }
          : { boxShadow: headerShadow }
      }
      className="fixed top-0 left-0 right-0 z-50 border-b border-gold/20 backdrop-blur-md"
      role="banner"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          className="flex items-center gap-2 text-gold no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={t('nav.logo')}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded bg-gold font-bold text-black"
            aria-hidden
          >
            LE
          </span>
          <span className="hidden font-display text-lg font-semibold text-gold sm:inline">
            {t('nav.logo')}
          </span>
        </a>

        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="Main navigation"
        >
          {navItems.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => scrollTo(id)}
              className="text-sm font-medium uppercase tracking-wide text-white/90 transition hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
            className="rounded-lg px-2 py-1 text-sm font-medium text-white/80 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={language === 'en' ? 'Switch to Hindi' : 'Switch to English'}
          >
            {language === 'en' ? 'हिंदी' : 'EN'}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-white/80 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <a
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('pricing');
            }}
            className="hidden rounded-lg border border-gold bg-transparent px-4 py-2 text-sm font-semibold uppercase text-gold transition hover:bg-gold hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-gold md:inline-block"
          >
            {t('nav.getStarted')}
          </a>

          <button
            type="button"
            className="rounded p-2 text-white md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gold/20 bg-black/95 md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
              {navItems.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => scrollTo(id)}
                  className="rounded-lg py-2 text-left text-sm font-medium uppercase text-white/90 hover:bg-white/5 hover:text-gold"
                >
                  {label}
                </button>
              ))}
              <a
                href="#pricing"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('pricing');
                }}
                className="rounded-lg border border-gold py-2 text-center text-sm font-semibold text-gold"
              >
                {t('nav.getStarted')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
