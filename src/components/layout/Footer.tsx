import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';

const socialLinks = [
  { name: 'Instagram', href: '#', icon: '📷' },
  { name: 'Twitter', href: '#', icon: '𝕏' },
  { name: 'Facebook', href: '#', icon: 'f' },
  { name: 'YouTube', href: '#', icon: '▶' },
];

const policyLinks = [
  { to: '/privacy-policy', key: 'privacy' },
  { to: '/terms-and-conditions', key: 'terms' },
  { to: '/refund-policy', key: 'refund' },
] as const;

export function Footer() {
  const { t } = useTranslation();
  const location = useLocation();

  const scrollTo = (id: string) => {
    if (location.pathname === '/') {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="border-t border-gold/20 bg-black py-12 dark:bg-black" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded bg-gold font-bold text-black">LE</span>
              <span className="font-display text-gold">{t('nav.logo')}</span>
            </div>
            <p className="mt-4 text-sm text-white/70">{t('footer.tagline')}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.quickLinks')}
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('problem')}
                  className="text-sm text-white/70 hover:text-gold focus:outline-none focus-visible:underline"
                >
                  {t('footer.links.problem')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('skills')}
                  className="text-sm text-white/70 hover:text-gold focus:outline-none focus-visible:underline"
                >
                  {t('footer.links.skills')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('pricing')}
                  className="text-sm text-white/70 hover:text-gold focus:outline-none focus-visible:underline"
                >
                  {t('footer.links.pricing')}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollTo('membership')}
                  className="text-sm text-white/70 hover:text-gold focus:outline-none focus-visible:underline"
                >
                  {t('footer.links.membership')}
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.policies')}
            </h3>
            <ul className="mt-4 space-y-2" role="list">
              {policyLinks.map(({ to, key }) => (
                <li key={key}>
                  <Link
                    to={to}
                    className="text-sm text-white/70 hover:text-gold focus:outline-none focus-visible:underline"
                  >
                    {t(`footer.links.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t('footer.follow')}
            </h3>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white/5 text-white transition hover:border-gold hover:bg-gold/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  aria-label={s.name}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-gold/10 pt-6 text-center text-sm text-white/60">
          {t('footer.copyright')}
        </p>
      </div>
    </footer>
  );
}
