import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteSettings } from '@/data/settings';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${siteSettings.brandName} — Premium Beauty Salon in Vancouver, BC`,
    template: `%s${siteSettings.seoDefaults.titleSuffix}`,
  },
  description: siteSettings.seoDefaults.defaultDescription,
  openGraph: {
    title: `${siteSettings.brandName} — Premium Beauty Salon in Vancouver, BC`,
    description: siteSettings.seoDefaults.defaultDescription,
    type: 'website',
    locale: 'en_CA',
    siteName: siteSettings.brandName,
  },
  metadataBase: new URL('https://lumierebeauty.ca'),
  alternates: { canonical: '/' },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {siteSettings.tracking.ga4Id && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${siteSettings.tracking.ga4Id}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${siteSettings.tracking.ga4Id}');
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main id="main-content" className="min-h-screen pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
