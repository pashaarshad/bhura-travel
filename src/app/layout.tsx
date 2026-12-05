import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { AppProvider } from "@/components/providers/AppProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";
import { TravelpayoutsDrive } from "@/components/TravelpayoutsDrive";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Bhuraro — Global Flight Search, Hotels, Transfers & Medical Travel",
    template: "%s | Bhuraro",
  },
  description:
    "Your World. Without Boundaries. Search global flights, hotels, airport transfers, guided tours, and accredited medical travel directly via verified global partners on Bhuraro.",
  keywords: [
    "Bhuraro",
    "global flight search",
    "international flights",
    "hotel comparison worldwide",
    "car hire and airport transfers",
    "tour packages",
    "travel insurance",
    "medical tourism",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Bhuraro — Your World. Without Boundaries.",
    description:
      "Search live international flights, stays, transfers, and curated tours across 190+ countries directly in one place.",
    url: SITE_URL,
    images: [{ url: "/assets/images/logo_with_png.png", width: 1200, height: 630, alt: "Bhuraro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhuraro — Your World. Without Boundaries.",
    description: "One Search. Global Travel.",
    images: ["/assets/images/logo_with_png.png"],
  },
  icons: {
    icon: "/assets/images/icon.png",
    apple: "/assets/images/icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Bhuraro",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/images/logo_with_png.png`,
    description:
      "Global travel routing platform connecting travellers directly with official airlines, hotel networks, airport transfers, tours, and accredited medical travel.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@bhuraro.com",
      url: `${SITE_URL}/help`,
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
        <TravelpayoutsDrive />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <AppProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <ChatbotWidget />
        </AppProvider>
      </body>
    </html>
  );
}
