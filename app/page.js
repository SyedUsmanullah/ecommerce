import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import CategoryGrid from '@/components/CategoryGrid';
import ProductCarousel from '@/components/ProductCarousel';
import FeatureSection from '@/components/FeatureSection';
import ProductSection from '@/components/ProductSection';
import Newsletter from '@/components/Newsletter';
import Footer from '@/components/Footer';
import { bridals, formals, newIn } from '@/data/siteData';

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />

      <main>
        <Hero />
        <CategoryGrid />
        <ProductCarousel />
        <FeatureSection />

        <ProductSection id="bridals" title="Bridals" products={bridals} />
        <ProductSection id="formals" title="Formals" products={formals} />
        <ProductSection id="new-in" title="New In" products={newIn} showViewAll={false} />

        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
