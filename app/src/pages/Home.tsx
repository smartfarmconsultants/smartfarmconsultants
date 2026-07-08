import HeroSection from '@/sections/HeroSection';
import AboutSnapshot from '@/sections/AboutSnapshot';
import ServicesOverview from '@/sections/ServicesOverview';
import ProductSpotlight from '@/sections/ProductSpotlight';
import Testimonials from '@/sections/Testimonials';
import CallToAction from '@/sections/CallToAction';

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSnapshot />
      <ServicesOverview />
      <ProductSpotlight />
      <Testimonials />
      <CallToAction />
    </>
  );
}
