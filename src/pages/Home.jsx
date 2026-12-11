import { useRef } from 'react';
import AboutQuoteSection from '../components/home/AboutQuoteSection.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import IndustriesFaqSection from '../components/home/IndustriesFaqSection.jsx';
import MarqueeVideoSection from '../components/home/MarqueeVideoSection.jsx';
import PlasticImpactShowcase from '../components/home/PlasticImpactShowcase.jsx';
import ProductCategoriesSection from '../components/home/ProductCategoriesSection.jsx';
import TrustComplianceSection from '../components/home/TrustComplianceSection.jsx';
import useGsapScroll from '../hooks/useGsapScroll.js';

export default function Home() {
  const pageRef = useRef(null);
  useGsapScroll(pageRef);

  return (
    <div className="home-page" ref={pageRef}>
      <HeroSection />
      <PlasticImpactShowcase />
      <AboutQuoteSection />
      <ProductCategoriesSection />
      <MarqueeVideoSection />
      <TrustComplianceSection />
      <IndustriesFaqSection />
    </div>
  );
}
