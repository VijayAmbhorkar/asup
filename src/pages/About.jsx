import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CirclePlay,
  Factory,
  Leaf,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Truck,
  Utensils,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb.jsx';
import VideoModal from '../components/common/VideoModal.jsx';
import AboutVideoTestimonials from '../components/about/AboutVideoTestimonials.jsx';
import { useSiteData } from '../context/SiteDataContext.jsx';
import { unsplashImage } from '../data/asupData.js';
import useGsapScroll from '../hooks/useGsapScroll.js';
import '../styles/about.css';

const facilityMetrics = [
  { value: 'Surat, Gujarat', label: 'Central Warehouse & Dispatch Hub', icon: MapPin },
  { value: '12+ Categories', label: 'Tableware, Cutlery & Sticks Range', icon: PackageCheck },
  { value: '24–48 Hours', label: 'Local Delivery Across Surat', icon: Truck },
  { value: 'Pan-India', label: 'Bulk Carton Transport to 28 States', icon: Factory },
];

const values = [
  {
    title: 'Zero Soggy Disasters',
    description: 'Bagasse plates and trays are selected to hold hot dal, curries and oily snacks without leaking.',
    image: 'photo-1547592180-85f173990554',
    size: 'about-value-card--small',
  },
  {
    title: '100% Plastic-Ban Safe',
    description: 'A practical product range aligned with CPCB and Gujarat Pollution Control Board requirements.',
    image: 'photo-1611284446314-60a58ac0deb9',
    size: 'about-value-card--small',
  },
  {
    title: 'Splinter-Free Precision',
    description: 'Smoothly finished wooden spoons, forks, knives, ice-cream sticks and candy sticks.',
    image: 'photo-1499195333224-3ce974eecb47',
    size: 'about-value-card--small',
  },
  {
    title: 'Built for Indian Weather & Delivery',
    description: 'Cups, glasses and thick straws for monsoon humidity, cold drinks and 45-minute cloud-kitchen deliveries.',
    image: 'photo-1544145945-f90425340c7e',
    size: 'about-value-card--wide',
  },
  {
    title: 'Factory-Direct Bulk & Retail Supply',
    description: 'Practical product options supplied from Surat for restaurants, confectioners, event planners and family gatherings.',
    image: 'photo-1555939594-58d7cb561ad1',
    size: 'about-value-card--wide',
  },
];

const certifications = [
  {
    title: 'CPCB Plastic-Ban Compliant',
    description: 'Product details and relevant compliance documents can be requested with an order.',
    icon: ShieldCheck,
  },
  {
    title: 'GPCB Approved Norms',
    description: 'A Gujarat-based supply range informed by state pollution-control requirements.',
    icon: BadgeCheck,
  },
  {
    title: 'Food-Grade Safe Materials',
    description: 'Ask for product-specific material and food-contact information before ordering.',
    icon: Utensils,
  },
  {
    title: '100% Biodegradable Range',
    description: 'Material and disposal guidance vary by item; confirm the product specification.',
    icon: Leaf,
  },
];

const qualityChecks = [
  'Hot gravy & boiling chai tested',
  'Splinter-free smooth wood finish',
  'Food-grade certified materials',
  'GST-ready bulk billing',
];

export default function About() {
  const pageRef = useRef(null);
  const { siteData } = useSiteData();
  const aboutCopy = siteData.pageCopy.about;
  const [videoOpen, setVideoOpen] = useState(false);
  useGsapScroll(pageRef);

  useEffect(() => {
    const previousTitle = document.title;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionMeta?.getAttribute('content');
    const createdMeta = !descriptionMeta;
    const meta = descriptionMeta || document.createElement('meta');

    if (createdMeta) {
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }

    document.title = aboutCopy.title;
    meta.setAttribute('content', aboutCopy.description);

    return () => {
      document.title = previousTitle;
      if (createdMeta) {
        meta.remove();
      } else if (previousDescription !== null) {
        meta.setAttribute('content', previousDescription || '');
      }
    };
  }, [aboutCopy.title, aboutCopy.description]);

  return (
    <div className="about-page" ref={pageRef}>
      <section className="about-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />
          <div className="about-hero__intro gsap-hero-enter">
            <p className="eyebrow"><span className="eyebrow__line" /> Made for Indian food service</p>
            <h1>{aboutCopy.heading}</h1>
            <p className="about-hero__summary">{aboutCopy.summary}</p>
          </div>

          <div className="about-gallery" aria-label="ASUP tableware and food-stick range">
            <figure className="about-gallery__item about-gallery__item--left gsap-hero-enter">
              <img src={unsplashImage('photo-1547592180-85f173990554', 900)} alt="A hot meal served with tableware" fetchPriority="high" />
              <figcaption>Made for hot meals</figcaption>
            </figure>
            <figure className="about-gallery__item about-gallery__item--center gsap-hero-enter">
              <img src={unsplashImage('photo-1603199506016-b9a594b593c0', 1400)} alt="Tableware arranged for everyday food service" fetchPriority="high" />
              <figcaption>Everyday tableware, supplied from Surat</figcaption>
            </figure>
            <figure className="about-gallery__item about-gallery__item--right gsap-hero-enter">
              <img src={unsplashImage('photo-1544145945-f90425340c7e', 900)} alt="Cold drinks prepared for serving" loading="lazy" />
              <figcaption>For cups, straws &amp; more</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="about-story section-pad">
        <div className="container">
          <div className="about-story-card">
            <div className="about-story-card__copy gsap-from-left">
              <article className="about-story-block">
                <p className="eyebrow">Where it started</p>
                <h2>Our Story — How ASUP Began</h2>
                <p>India’s single-use plastic restrictions left cafes, street-food stalls, wedding caterers and ice-cream makers looking for alternatives that could keep up with daily service. Paper straws can soften, and lightweight plates may bend under hot dal or gravy.</p>
                <p>ASUP started in Surat to make sturdy, affordable options easier to source. Buyers can check product specifications and request samples before ordering, helping them choose suitable alternatives and avoid the risk of penalties for banned items.</p>
              </article>
              <article className="about-story-block about-story-block--mission">
                <p className="eyebrow">What we are changing</p>
                <h2>Our Mission &amp; Vision</h2>
                <p>We supply 12+ categories of dependable, food-grade alternatives—from heavy-duty plates and leak-proof cups to smooth ice-cream sticks, candy sticks and food flags.</p>
                <p>Our aim is straightforward: make practical options available to bulk B2B buyers and Indian homes, with clear product information for every order.</p>
              </article>
            </div>

            <div className="about-story-card__visual gsap-from-right">
              <img className="about-story-card__main-image" src={unsplashImage('photo-1603199506016-b9a594b593c0', 1000)} alt="Plates and tableware set out for a shared meal" loading="lazy" />
              <img className="about-story-card__inset-image" src={unsplashImage('photo-1499195333224-3ce974eecb47', 500)} alt="Colourful confectionery served on food sticks" loading="lazy" />
              <div className="about-story-card__compliance"><ShieldCheck size={18} /><span>100% CPCB &amp; GPCB<br />compliant range</span></div>
              <span className="about-story-card__caption"><Leaf size={14} /> Practical choices, from Surat</span>
            </div>
          </div>
        </div>
      </section>

      {/* <section className="about-facility section-pad">
        <div className="container">
          <div className="about-section-heading about-section-heading--center gsap-fade-up">
            <p className="eyebrow"><span className="eyebrow__line" /> Manufacturing &amp; distribution hub</p>
            <h2>Built in Gujarat. Supplying Across India.</h2>
            <p>One Surat base for product sourcing, order coordination and dispatch to local and pan-India buyers.</p>
          </div>

          <div className="about-metrics">
            {facilityMetrics.map(({ value, label, icon: Icon }) => (
              <article className="about-metric gsap-fade-up" key={value}>
                <span className="about-metric__icon"><Icon size={20} /></span>
                <h3>{value}</h3>
                <p>{label}</p>
              </article>
            ))}
          </div>

          <div className="about-facility__media">
            <div className="about-facility__banner">
              <img src={unsplashImage('photo-1603199506016-b9a594b593c0', 1800)} alt="Tableware assortment ready for food service" loading="lazy" />
              <span className="about-facility__shade" />
              <div className="about-facility__banner-copy">
                <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> See the range in use</p>
                <h3>Products made for busy kitchens and serving counters.</h3>
                <button className="about-video-trigger" type="button" onClick={() => setVideoOpen(true)} aria-label="Play sample facility video">
                  <CirclePlay size={22} /> Play sample video
                </button>
              </div>
              <span className="about-facility__banner-label">ASUP · SURAT, INDIA</span>
            </div>

            <div className="about-facility__details">
              <div className="about-quality">
                <p className="eyebrow">Quality checks</p>
                <h3>Useful details, checked by product.</h3>
                <ul>
                  {qualityChecks.map((check) => <li key={check}><Check size={16} />{check}</li>)}
                </ul>
              </div>
              <div className="about-capacity">
                <p className="eyebrow">Production &amp; dispatch capacity</p>
                <h3>Ready for repeat orders.</h3>
                <div className="about-capacity__stats">
                  <div><strong>12+</strong><span>product categories</span></div>
                  <div><strong>Bulk</strong><span>carton enquiries</span></div>
                  <div><strong>India</strong><span>delivery coverage</span></div>
                </div>
                <p className="about-capacity__note">Quantities and dispatch dates are confirmed against product availability and destination.</p>
              </div>
            </div>
          </div>
        </div>
      </section> */}

      <AboutVideoTestimonials />

      {/* <section className="about-values section-pad">
        <div className="container">
          <div className="about-section-heading gsap-fade-up">
            <p className="eyebrow"><span className="eyebrow__line" /> Built on practical values</p>
            <h2>What Makes ASUP Disposables Dependable</h2>
            <p>Products chosen around real food, real weather and the pace of Indian service.</p>
          </div>
          <div className="about-values__grid">
            {values.map((value, index) => (
              <article
                className={`about-value-card ${value.size} gsap-fade-up`}
                key={value.title}
                style={{ backgroundImage: `linear-gradient(180deg, rgba(17, 44, 31, 0.1) 0%, rgba(17, 44, 31, 0.88) 100%), url("${unsplashImage(value.image, 1000)}")` }}
              >
                <span className="about-value-card__number">0{index + 1}</span>
                <div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </div>
                <Leaf className="about-value-card__leaf" size={18} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section className="about-certifications section-pad">
        <div className="container">
          <div className="about-section-heading about-section-heading--center gsap-fade-up">
            <p className="eyebrow"><span className="eyebrow__line" /> Clear product information</p>
            <h2>Tested &amp; Compliant Quality Standards</h2>
            <p>Ask our team for specifications and current documentation for the products you plan to order.</p>
          </div>
          <div className="about-certifications__grid">
            {certifications.map(({ title, description, icon: Icon }) => (
              <article className="about-certification-card gsap-fade-up" key={title}>
                <span className="about-certification-card__icon"><Icon size={23} /></span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section> */}

      {/* <section className="about-cta">
        <div className="container">
          <div className="about-cta__heading gsap-fade-up">
            <p className="eyebrow"><span className="eyebrow__line" /> Work with ASUP</p>
            <h2>Tell us what you’re serving.</h2>
          </div>
          <div className="about-cta__grid">
            <article className="about-cta-card about-cta-card--business gsap-fade-up">
              <span className="about-cta-card__icon"><PackageCheck size={22} /></span>
              <p className="eyebrow">For restaurants, caterers &amp; brands</p>
              <h3>Buying for your business?</h3>
              <p>Need bulk cartons or custom food flags &amp; sticks? Ask about product details and sample kits.</p>
              <Link className="button button--primary" to="/contact">Contact Wholesale Team <ArrowRight size={16} /></Link>
            </article>
            <article className="about-cta-card about-cta-card--home gsap-fade-up">
              <span className="about-cta-card__icon"><Leaf size={22} /></span>
              <p className="eyebrow">For homes, parties &amp; events</p>
              <h3>Hosting a gathering?</h3>
              <p>Planning a birthday, pooja or family function? Explore sturdy tableware options for your guests.</p>
              <Link className="button button--outline" to="/categories/cutlery">Explore Our Categories <ArrowRight size={16} /></Link>
            </article>
          </div>
        </div>
      </section> */}
      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </div>
  );
}
