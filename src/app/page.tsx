import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { Hero } from '@/components/home/Hero';
import { DealsSection } from '@/components/home/DealsSection';
import { PopularDestinations } from '@/components/home/PopularDestinations';
import { WhyChoose } from '@/components/home/WhyChoose';
import { FlightDeals } from '@/components/home/FlightDeals';
import { SingaporePromo, HotelPromo } from '@/components/home/Promos';
import { QuickLinks } from '@/components/home/QuickLinks';
import { PopularRoutes } from '@/components/home/PopularRoutes';
import { FAQ } from '@/components/home/FAQ';

export default function HomePage() {
  return (
    <>
      {/* Header - Now white/clean */}
      <Header />

      {/* Hero Section with Search */}
      <div style={{ backgroundColor: 'var(--color-bg-dark)' }}>
        <Hero />
      </div>

      {/* Deals Section */}
      <DealsSection />

      {/* Popular Destinations */}
      <PopularDestinations />

      {/* Why Choose Bhuraro */}
      <WhyChoose />

      {/* Promo & Links Section */}
      <SingaporePromo />
      <QuickLinks />

      {/* Popular Routes */}
      <PopularRoutes />

      {/* Main content */}
      <HotelPromo />
      <main>
        <FlightDeals />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
