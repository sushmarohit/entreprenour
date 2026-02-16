import { useTranslation } from 'react-i18next';
import { PolicyLayout } from '../components/layout/PolicyLayout';

export function TermsAndConditions() {
  const { t } = useTranslation();

  const sections = [
    { title: 'legal.terms.section1Title', content: 'legal.terms.section1Content' },
    { title: 'legal.terms.section2Title', content: 'legal.terms.section2Content' },
    { title: 'legal.terms.section3Title', content: 'legal.terms.section3Content' },
    { title: 'legal.terms.section4Title', content: 'legal.terms.section4Content' },
    { title: 'legal.terms.section5Title', content: 'legal.terms.section5Content' },
    { title: 'legal.terms.section6Title', content: 'legal.terms.section6Content' },
  ];

  return (
    <PolicyLayout titleKey="legal.terms.title">
      <p className="mt-2 text-sm text-white/60">{t('legal.lastUpdated')}: {t('legal.terms.updated')}</p>
      <div className="mt-10 space-y-8">
        {sections.map(({ title, content }) => (
          <section key={title}>
            <h2 className="text-xl font-semibold text-gold">{t(title)}</h2>
            <p className="mt-3 whitespace-pre-line text-white/90">{t(content)}</p>
          </section>
        ))}
      </div>
    </PolicyLayout>
  );
}
