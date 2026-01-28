import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { Hero } from '@/components/home/Hero';
import { ServiceCards } from '@/components/home/ServiceCards';
import { PromoCalendar } from '@/components/home/PromoCalendar';
import { FAQ } from '@/components/home/FAQ';

export default function HomePage() {
  return (
    <>
      {/* Dark unified section: Header + Hero */}
      <div style={{ backgroundColor: 'var(--color-bg-dark)' }}>
        <Header />
        <Hero />
      </div>

      {/* Main content */}
      <main>
        <ServiceCards />
        <PromoCalendar />
        <FAQ />
      </main>

      <Footer />
    </>
  );
}
