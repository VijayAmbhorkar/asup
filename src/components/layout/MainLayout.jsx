import { Suspense } from 'react';
import { MessageCircle } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import LenisWrapper from '../common/LenisWrapper.jsx';
import Preloader from '../common/Preloader.jsx';
import { useSiteData } from '../../context/SiteDataContext.jsx';
import { createWhatsAppUrl } from '../../data/asupData.js';

export default function MainLayout() {
  const { siteData } = useSiteData();
  const generalWhatsAppUrl = createWhatsAppUrl(
    'Hello ASUP Surat, I have a general enquiry about your eco-friendly tableware and food-stick range. Please help me.',
    siteData.settings.whatsappNumber,
  );

  return (
    <LenisWrapper>
      <Preloader />
      <div id="top" />
      <Header />
      <main className="asup-main">
        <Suspense fallback={<Preloader isFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <a className="whatsapp-float" href={generalWhatsAppUrl} target="_blank" rel="noopener noreferrer" aria-label="Start a WhatsApp enquiry">
        <MessageCircle size={21} />
        <span>Let’s talk</span>
      </a>
    </LenisWrapper>
  );
}
