import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';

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
      </body>
    </html>
  );
}
