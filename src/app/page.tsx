import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { Hero } from '@/components/home/Hero';
import { FlightDeals } from '@/components/home/FlightDeals';
import { SingaporePromo, HotelPromo } from '@/components/home/Promos';
import { PopularRoutes } from '@/components/home/PopularRoutes';
import { FAQ } from '@/components/home/FAQ';
import { WhyChooseUs } from '@/components/home/WhyChooseUs';

export default function HomePage() {
  return (
    <>
      <Header />

      <main>
        {/* 1. Hero Section (Search) */}
        <Hero />

        {/* 2. Deals Section (Cards) */}
        <FlightDeals />

        {/* 3. Popular Destinations */}
        <PopularRoutes />

        {/* 4. Why Choose Bhuraro? */}
        <WhyChooseUs />

        {/* Additional Content / Promos */}
        <SingaporePromo />
        <HotelPromo />

        <FAQ />
      </main>

      <Footer />
    </>
  );
}
