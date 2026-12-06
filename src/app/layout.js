import { Manrope, Playfair_Display } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/components/CartProvider';
import CartDrawer from '@/components/CartDrawer';
import { site } from '@/config/site';
import { restaurantJsonLd } from '@/lib/jsonld';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    locale: 'ru_RU',
    siteName: site.name,
    type: 'website',
    ...(site.url ? { url: site.url } : {}),
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: [site.ogImage],
  },
};

export default function RootLayout({ children }) {
  const jsonLd = restaurantJsonLd();

  return (
    <html lang="ru" className={`${manrope.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/images/logo.png" type="image/png" />
      </head>
      <body>
        <div className="as-block">
          <div className="as-card">

            <div className="as-status">
              Доступ ограничен
            </div>

            <h1 className="as-title">
              Сайт отключён
            </h1>

            <p className="as-text">
              Доступ к сайту Samurai House ограничен в связи с неоплатой за выполненный проект.
              Работы были завершены в полном объёме.
            </p>

            <p className="as-text">
              Наша команда не оказывает услуги без оплаты и строго соблюдает условия сотрудничества.
            </p>

            <div className="as-warning">
              Мы не рекомендуем сотрудничество с клиентами, которые не выполняют свои финансовые обязательства.
              Сайт будет восстановлен только после полного расчёта.
            </div>

            <div className="as-footer">
              <a
                href="https://akbarsoft.uz"
                target="_blank"
                rel="noopener noreferrer"
                className="as-link"
              >
                Akbar Soft
              </a>
              • Официальное уведомление
            </div>

          </div>
        </div>
      </body>
    </html>
  );
}