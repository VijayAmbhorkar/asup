import { useRef } from 'react';
import { Leaf, ShieldCheck } from 'lucide-react';
import Breadcrumb from '../components/common/Breadcrumb.jsx';
import AboutVideoTestimonials from '../components/about/AboutVideoTestimonials.jsx';
import { useSiteData } from '../context/SiteDataContext.jsx';
import { resolveImageUrl } from '../data/asupData.js';
import useGsapScroll from '../hooks/useGsapScroll.js';
import usePageSeo from '../hooks/usePageSeo.js';
import '../styles/about.css';

export default function About() {
  const pageRef = useRef(null);
  const { siteData } = useSiteData();
  const aboutCopy = siteData.pageCopy.about;

  useGsapScroll(pageRef);
  usePageSeo({
    title: aboutCopy.title,
    description: aboutCopy.description,
    canonicalPath: '/about',
  });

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

          <div className="about-gallery" aria-label="ASUP wooden cutlery and food-stick range">
            <figure className="about-gallery__item about-gallery__item--left gsap-hero-enter">
              <img
                src={resolveImageUrl('photo-1547592180-85f173990554', 900)}
                alt="Hot meal served with smooth wooden cutlery"
                fetchPriority="high"
              />
              <figcaption>Made for hot meals</figcaption>
            </figure>
            <figure className="about-gallery__item about-gallery__item--center gsap-hero-enter">
              <img
                src={resolveImageUrl('photo-1603199506016-b9a594b593c0', 1400)}
                alt="Eco-friendly cutlery and sticks arranged for everyday food service"
                fetchPriority="high"
              />
              <figcaption>Everyday cutlery &amp; sticks, supplied from Surat</figcaption>
            </figure>
            <figure className="about-gallery__item about-gallery__item--right gsap-hero-enter">
              <img
                src={resolveImageUrl('photo-1544145945-f90425340c7e', 900)}
                alt="Cold drinks prepared with paper straws and beverage stirrers"
                loading="lazy"
                decoding="async"
              />
              <figcaption>For straws, stirrers &amp; more</figcaption>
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
                <p>
                  India’s single-use plastic restrictions left cafes, street-food stalls, wedding
                  caterers and ice-cream makers looking for alternatives that could keep up with
                  daily service. Poor-quality substitutes can splinter, soften too quickly, or fail
                  during takeaway delivery.
                </p>
                <p>
                  ASUP started in Surat to make sturdy, affordable options easier to source. Buyers
                  can check product specifications and request samples before ordering, helping them
                  choose suitable alternatives and avoid the risk of penalties for banned items.
                </p>
              </article>
              <article className="about-story-block about-story-block--mission">
                <p className="eyebrow">What we are changing</p>
                <h2>Our Mission &amp; Vision</h2>
                <p>
                  We supply dependable, food-grade alternatives—from splinter-free wooden forks,
                  spoons, knives, straws, and stirrers to smooth ice-cream sticks, candy sticks,
                  and presentation flags.
                </p>
                <p>
                  Our aim is straightforward: make practical options available to bulk B2B buyers
                  and Indian homes, with clear product information for every order.
                </p>
              </article>
            </div>

            <div className="about-story-card__visual gsap-from-right">
              <img
                className="about-story-card__main-image"
                src={resolveImageUrl('photo-1603199506016-b9a594b593c0', 1000)}
                alt="Wooden cutlery and food service essentials set out for a meal"
                loading="lazy"
                decoding="async"
              />
              <img
                className="about-story-card__inset-image"
                src={resolveImageUrl('photo-1499195333224-3ce974eecb47', 500)}
                alt="Colourful confectionery served on food sticks"
                loading="lazy"
                decoding="async"
              />
              <div className="about-story-card__compliance">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>100% CPCB &amp; GPCB<br />compliant range</span>
              </div>
              <span className="about-story-card__caption">
                <Leaf size={14} aria-hidden="true" /> Practical choices, from Surat
              </span>
            </div>
          </div>
        </div>
      </section>

      <AboutVideoTestimonials />
    </div>
  );
}
