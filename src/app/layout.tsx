import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/constants";
import { AppProvider } from "@/components/providers/AppProvider";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatbotWidget } from "@/components/layout/ChatbotWidget";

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
    default: "Bhuraro — Global Flight Comparison, Hotels, Tours & Medical Travel",
    template: "%s | Bhuraro",
  },
  description:
    "Your World. Without Boundaries. Compare global flights across 500+ airlines, discover luxury and budget hotel deals, airport transfers, guided tours, and accredited medical travel on Bhuraro.",
  keywords: [
    "Bhuraro",
    "global flight comparison",
    "cheap international flights",
    "hotel deals worldwide",
    "car rental and airport transfers",
    "tour packages",
    "travel insurance",
    "medical tourism platform",
    "online travel metasearch",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: "Bhuraro — Your World. Without Boundaries.",
    description:
      "Compare global flights, stays, transfers, tours, and accredited medical travel—routed directly to verified partners with zero markup.",
    url: SITE_URL,
    images: [{ url: "/assets/images/logo_with_png.png", width: 1200, height: 630, alt: "Bhuraro" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhuraro — Your World. Without Boundaries.",
    description: "One Search. Global Travel. Zero hidden fees.",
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
      "Global travel metasearch and affiliate routing platform comparing international flights, hotels, car hire, tours, travel insurance, and medical tourism.",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "support@bhuraro.com",
      url: `${SITE_URL}/help`,
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bhuraro",
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/flights?origin=JFK&destination={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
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
