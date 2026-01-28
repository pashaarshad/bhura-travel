import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import { SearchWidget } from '@/components/search/SearchWidget';
import { ServiceCards } from '@/components/home/ServiceCards';
import { PromoCalendar } from '@/components/home/PromoCalendar';
import { FAQ } from '@/components/home/FAQ';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <SearchWidget />
        <ServiceCards />
        <PromoCalendar />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
