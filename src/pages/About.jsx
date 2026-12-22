import { useRef } from "react";
import { Leaf, ShieldCheck } from "lucide-react";
import Breadcrumb from "../components/common/Breadcrumb.jsx";
import AboutVideoTestimonials from "../components/about/AboutVideoTestimonials.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { ABOUT_VIDEO_TESTIMONIALS } from "../data/asupData.js";
import useGsapScroll from "../hooks/useGsapScroll.js";
import usePageSeo from "../hooks/usePageSeo.js";
import "../styles/about.css";
import CenterImg from "../assets/images/about-us/center-group.webp";
import leftCelebrate from "../assets/images/about-us/left-group.webp";
import DustBinAwareness from "../assets/images/about-us/dustbin-awareness.webp";
import StartedGroup from "../assets/images/about-us/started-group.webp";

export default function About() {
  const pageRef = useRef(null);
  const { siteData } = useSiteData();
  const aboutCopy = siteData.pageCopy.about;

  useGsapScroll(pageRef);
  usePageSeo({
    title: aboutCopy.title,
    description: aboutCopy.description,
    canonicalPath: "/about",
  });

  return (
    <div className="about-page" ref={pageRef}>
      <section className="about-hero">
        <div className="container">
          <Breadcrumb
            items={[{ label: "Home", to: "/" }, { label: "About Us" }]}
          />
          <div className="about-hero__intro gsap-hero-enter">
            <p className="eyebrow">
              <span className="eyebrow__line" /> Sustainable Choices for a
              Better Everyday—Without Compromise.
            </p>
            <h1>{aboutCopy.heading}</h1>
            <p className="about-hero__summary">{aboutCopy.summary}</p>
          </div>

          <div
            className="about-gallery"
            aria-label="ASUP wooden cutlery and food-stick range"
          >
            <figure className="about-gallery__item about-gallery__item--left gsap-hero-enter">
              <img
                src={DustBinAwareness}
                alt="Hot meal served with smooth wooden cutlery"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>Made for hot meals</figcaption>
            </figure>
            <figure className="about-gallery__item about-gallery__item--center gsap-hero-enter">
              <img
                src={CenterImg}
                alt="Eco-friendly cutlery and sticks arranged for everyday food service"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <figcaption>
                Everyday cutlery &amp; sticks, supplied from Surat
              </figcaption>
            </figure>
            <figure className="about-gallery__item about-gallery__item--right gsap-hero-enter">
              <img
                src={leftCelebrate}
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
                  Since India banned low-utility, high-littering single-use
                  plastics on 1 July 2022 under the Plastic Waste Management
                  Amendment Rules, businesses and citizens alike have looked for
                  alternatives that actually work. <br />
                </p>
                <p>
                  ASUP, an initiative by the Zero Group
                  of Companies —stepped forward from Surat to turn policy into
                  practical everyday action. We go beyond manufacturing
                  eco-friendly tableware and wooden food-service essentials.
                  Through powerful Information, Education, and Communication
                  (IEC) efforts, we connect everyday choices to national
                  milestones like the Single-Use Plastic Ban, Extended Producer
                  Responsibility (EPR), and the citizen spirit of Har Ghar
                  Tiranga.
                </p>
              </article>
              <article className="about-story-block about-story-block--mission">
                <p className="eyebrow">What we are changing</p>
                <h2>Our Mission &amp; Vision</h2>
                <p>
                  Inform. Educate. Transform. To deliver dependable,
                  zero-plastic alternatives while inspiring responsible
                  citizenship—turning compliance into culture across businesses,
                  campuses, and homes.
                </p>
                <p>
                  One Responsible Step. Three National Policies Achieved. To
                  lead India’s journey from plastic waste to national
                  pride—creating a future where sustainability is second nature
                  and every choice leaves a lighter footprint.
                </p>
              </article>
            </div>

            <div className="about-story-card__visual gsap-from-right">
              <img
                className="about-story-card__main-image"
                src={StartedGroup}
                alt="Wooden cutlery and food service essentials set out for a meal"
                loading="lazy"
                decoding="async"
              />
              <img
                className="about-story-card__inset-image"
                src={CenterImg}
                alt="Colourful confectionery served on food sticks"
                loading="lazy"
                decoding="async"
              />
              <div className="about-story-card__compliance">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>
                  100% CPCB &amp; GPCB
                  <br />
                  compliant range
                </span>
              </div>
              <span className="about-story-card__caption">
                <Leaf size={14} aria-hidden="true" /> Practical choices, from
                Surat
              </span>
            </div>
          </div>
        </div>
      </section>

      <AboutVideoTestimonials
        items={ABOUT_VIDEO_TESTIMONIALS}
        sliderKey="about-combined-testimonials"
        title="Testimonials"
      />
    </div>
  );
}
