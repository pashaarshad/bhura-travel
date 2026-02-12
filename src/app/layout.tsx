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
  title: 'bhuraro.com - Book Cheap Flights, Hotels & Car Hire',
  description: 'Find and book cheap flights, compare prices from hundreds of airlines, and save on your next trip with bhuraro.com. Search hotels and car hire deals.',
  keywords: 'cheap flights, flight booking, hotels, car hire, travel deals, airfare comparison',
  authors: [{ name: 'bhuraro.com' }],
  openGraph: {
    title: 'bhuraro.com - Book Cheap Flights, Hotels & Car Hire',
    description: 'Find and book cheap flights from hundreds of airlines. Compare prices and save on your next trip.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'bhuraro.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'bhuraro.com - Book Cheap Flights, Hotels & Car Hire',
    description: 'Find and book cheap flights from hundreds of airlines.',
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
