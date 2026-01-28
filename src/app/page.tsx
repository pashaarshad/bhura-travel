import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { Hero } from '@/components/home/Hero';
import { FlightDeals } from '@/components/home/FlightDeals';
import { SingaporePromo, HotelPromo } from '@/components/home/Promos';
import { QuickLinks } from '@/components/home/QuickLinks';
import { FAQ } from '@/components/home/FAQ';

export default function HomePage() {
  return (
    <>
      {/* Dark unified section: Header + Hero */}
      <div style={{ backgroundColor: 'var(--color-bg-dark)' }}>
        <Header />
        <Hero />
      </div>

      {/* Promo & Links Section - Dark Themed */}
      <SingaporePromo />
      <QuickLinks />

      {/* Main content - Light/White */}
      <HotelPromo />
      <main>
        <FlightDeals />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
