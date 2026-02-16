import { useTranslation } from 'react-i18next';
import { PolicyLayout } from '../components/layout/PolicyLayout';

export function PrivacyPolicy() {
  const { t } = useTranslation();

  const sections = [
    { title: 'legal.privacy.section1Title', content: 'legal.privacy.section1Content' },
    { title: 'legal.privacy.section2Title', content: 'legal.privacy.section2Content' },
    { title: 'legal.privacy.section3Title', content: 'legal.privacy.section3Content' },
    { title: 'legal.privacy.section4Title', content: 'legal.privacy.section4Content' },
    { title: 'legal.privacy.section5Title', content: 'legal.privacy.section5Content' },
    { title: 'legal.privacy.section6Title', content: 'legal.privacy.section6Content' },
  ];

  return (
    <PolicyLayout titleKey="legal.privacy.title">
      <p className="mt-2 text-sm text-white/60">
        {t('legal.lastUpdated')}: {t('legal.privacy.updated')}
      </p>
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
