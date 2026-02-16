import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Header } from './Header';
import { Footer } from './Footer';

type PolicyLayoutProps = {
  children: React.ReactNode;
  titleKey: string;
};

export function PolicyLayout({ children, titleKey }: PolicyLayoutProps) {
  const { t } = useTranslation();

  return (
    <>
      <Header />
      <main id="main-content" className="min-h-screen bg-black pt-24 pb-16">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            ← {t('legal.backToHome')}
          </Link>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            {t(titleKey)}
          </h1>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
