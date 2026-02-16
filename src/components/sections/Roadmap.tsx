import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionReveal } from '../ui/SectionReveal';
import { fetchRoadmap } from '../../services/roadmapApi';

const RoadmapIcon = () => (
  <svg
    className="h-8 w-8 text-gold"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    aria-hidden
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  </svg>
);

export function Roadmap() {
  const { t } = useTranslation();
  const [skill, setSkill] = useState('');
  const [steps, setSteps] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    setError('');
    setLoading(true);
    setSteps([]);
    try {
      const result = await fetchRoadmap(skill || 'entrepreneurship');
      setSteps(result);
    } catch {
      setError(t('roadmap.error'));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleGenerate();
  };

  return (
    <SectionReveal id="roadmap" className="bg-black py-16 dark:bg-black sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-gold/20 bg-surface-light/50 p-6 shadow-card-glow sm:p-10">
          <div className="mb-6 flex justify-center" aria-hidden>
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gold/10">
              <RoadmapIcon />
            </div>
          </div>
          <h2 className="text-center text-2xl font-bold text-white sm:text-3xl">
            {t('roadmap.headline')}
          </h2>
          <p className="mt-2 text-center text-sm text-white/70">
            {t('roadmap.placeholder')}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={skill}
              onChange={(e) => setSkill(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Sales, Public Speaking, Ads…"
              className="flex-1 rounded-xl border border-gold/30 bg-black/50 px-4 py-3 text-white placeholder:text-white/50 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30"
              aria-label={t('roadmap.placeholder')}
              disabled={loading}
            />
            <button
              type="button"
              onClick={handleGenerate}
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 font-semibold text-black transition hover:opacity-90 disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {loading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" aria-hidden />
                  {t('roadmap.loading')}
                </>
              ) : (
                <>
                  <RoadmapIcon />
                  {t('roadmap.generate')}
                </>
              )}
            </button>
          </div>

          {error && (
            <p className="mt-4 text-center text-sm text-amber-400" role="alert">
              {error}
            </p>
          )}

          <AnimatePresence mode="wait">
            {steps.length > 0 && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-10"
              >
                <p className="mb-4 flex items-center justify-center gap-2 text-sm font-semibold uppercase tracking-wider text-gold">
                  <RoadmapIcon />
                  {t('roadmap.title')}
                </p>
                <ol className="space-y-4" role="list">
                  {steps.map((step, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex gap-4 rounded-lg border border-gold/10 bg-black/30 px-4 py-3"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold/20 text-sm font-bold text-gold">
                        {i + 1}
                      </span>
                      <span className="text-white/90">{step}</span>
                    </motion.li>
                  ))}
                </ol>
                <p className="mt-6 text-center text-xs text-white/50">
                  {t('roadmap.generatedBy')}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SectionReveal>
  );
}
