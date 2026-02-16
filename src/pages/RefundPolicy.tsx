import { useTranslation } from 'react-i18next';
import { PolicyLayout } from '../components/layout/PolicyLayout';

export function RefundPolicy() {
  const { t } = useTranslation();

  const sections = [
    { title: 'legal.refund.section1Title', content: 'legal.refund.section1Content' },
    { title: 'legal.refund.section2Title', content: 'legal.refund.section2Content' },
    { title: 'legal.refund.section3Title', content: 'legal.refund.section3Content' },
    { title: 'legal.refund.section4Title', content: 'legal.refund.section4Content' },
    { title: 'legal.refund.section5Title', content: 'legal.refund.section5Content' },
  ];

  return (
    <PolicyLayout titleKey="legal.refund.title">
      <p className="mt-2 text-sm text-white/60">{t('legal.lastUpdated')}: {t('legal.refund.updated')}</p>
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
