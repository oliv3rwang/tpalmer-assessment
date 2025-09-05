import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductSuite from '@/components/ProductSuite';
import Features from '@/components/Features';
import CaseStudies from '@/components/CaseStudies';
import CaseStudies2 from '@/components/CaseStudies2';
import FAQ from '@/components/FAQ';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductSuite />
      <Features />
      <CaseStudies />
      <FAQ />
      <CaseStudies2 />
      <HeroBanner />
      <Footer />
    </div>
  );
}