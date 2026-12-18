import { useRef } from 'react';
import AboutQuoteSection from '../components/home/AboutQuoteSection.jsx';
import HeroSection from '../components/home/HeroSection.jsx';
import IndustriesFaqSection from '../components/home/IndustriesFaqSection.jsx';
import MarqueeVideoSection from '../components/home/MarqueeVideoSection.jsx';
import PlasticImpactShowcase from '../components/home/PlasticImpactShowcase.jsx';
import ProductCategoriesSection from '../components/home/ProductCategoriesSection.jsx';
import TrustComplianceSection from '../components/home/TrustComplianceSection.jsx';
import { useSiteData } from '../context/SiteDataContext.jsx';
import useGsapScroll from '../hooks/useGsapScroll.js';
import usePageSeo from '../hooks/usePageSeo.js';

export default function Home() {
  const pageRef = useRef(null);
  const { siteData } = useSiteData();
  const homeCopy = siteData.pageCopy.home;

  useGsapScroll(pageRef);
  usePageSeo({
    title: homeCopy.title,
    description: homeCopy.description,
    canonicalPath: '/',
  });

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
