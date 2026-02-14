import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05203c',
};

export const metadata: Metadata = {
  title: 'Bhuraro – One Search. All Travel. | Flights, Hotels, Car Hire & Tours',
  description: 'Bhuraro is a next-generation global travel aggregator. Compare flights from 500+ airlines, 2M+ hotels, car rentals, tours & travel insurance — all in one search. Travel with Trust.',
  keywords: 'cheap flights NZ, flight comparison, hotels, car hire, travel deals, New Zealand flights, Auckland flights, Fiji packages, Bali deals, travel aggregator, travel insurance, tours',
  authors: [{ name: 'Bhuraro' }],
  openGraph: {
    title: 'Bhuraro – One Search. All Travel.',
    description: 'Compare flights, hotels, car rentals, tours & insurance across global providers. One search is all you need. Travel with Trust.',
    type: 'website',
    locale: 'en_NZ',
    siteName: 'Bhuraro',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bhuraro – One Search. All Travel.',
    description: 'Compare 500+ airlines, 2M+ hotels, car hire & tours. Travel with Trust.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Providers>
          {children}
        </Providers>
        <Script
          id="custom-loader-script"
          strategy="afterInteractive"
          data-noptimize="1"
          data-cfasync="false"
          data-wpfc-render="false"
        >
          {`
            (function () {
                var script = document.createElement("script");
                script.async = 1;
                script.src = 'https://emrld.cc/NDk3ODA4.js?t=497808';
                document.head.appendChild(script);
            })();
          `}
        </Script>
      </body>
    </html>
  );
}
