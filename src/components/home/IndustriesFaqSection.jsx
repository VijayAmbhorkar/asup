import { MapPin } from "lucide-react";
import { useState } from "react";
import { useSiteData } from "../../context/SiteDataContext.jsx";

export default function IndustriesFaqSection() {
  const [openFaq, setOpenFaq] = useState(0);
  const { siteData } = useSiteData();
  const { faqs } = siteData;

  return (
    <section className="industries-faq section-pad">
      <div className="container">
        {/* <div className="section-heading section-heading--row">
          <div className="gsap-from-left">
            <p className="eyebrow"><span className="eyebrow__line" /> Made to work across the day</p>
            <h2>Industries we serve</h2>
          </div>
          <p className="section-heading__copy gsap-from-right">From a neighbourhood tea counter to large-format catering, ASUP helps teams source their service essentials.</p>
        </div>
        <div className="industry-grid">
          {industries.map((industry, index) => {
            const Icon = industryIcons[index];
            return (
              <article className="industry-card gsap-fade-up" key={industry.name}>
                <span className="industry-card__icon"><Icon size={21} strokeWidth={1.8} /></span>
                <span className="industry-card__index">0{index + 1}</span>
                <h3>{industry.name}</h3>
                <p>{industry.detail}</p>
              </article>
            );
          })}
        </div> */}

        <div className="faq-hub">
          <div className="faq-column gsap-from-left">
            <p className="eyebrow">
              <span className="eyebrow__line" /> The useful details
            </p>
            <h2>Frequently asked questions</h2>
            <p className="faq-column__intro">
              A few things buyers usually want to know before ordering.
            </p>
            <div className="faq-list">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <article
                    className={`faq-item${isOpen ? " faq-item--open" : ""}`}
                    key={faq.question}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      >
                        <span className="faq-item__number">0{index + 1}</span>
                        <span>{faq.question}</span>
                        <span className="faq-item__toggle" aria-hidden="true">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>
                    </h3>
                    <div
                      className="faq-item__answer"
                      id={`faq-answer-${index}`}
                      hidden={!isOpen}
                    >
                      <p>{faq.answer}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <aside className="hub-card gsap-from-right">
            <div className="hub-card__map">
              <iframe
                title="Map showing Surat, Gujarat, India"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1860.4761819786545!2d72.85570103882945!3d21.154293946593555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0502a2f609333%3A0x75f9f7b046ae7ad6!2sSwasthik%20Twp%2C%20Navagam%2C%20Surat%2C%20Gujarat%20394210!5e0!3m2!1sen!2sin!4v1797923327634!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="hub-card__map-label">
                <MapPin size={14} /> Surat, Gujarat
              </span>
            </div>
            <div className="hub-card__details">
              <p className="eyebrow">Our home base</p>
              <h3>
                ASUP Factory,
                <br />
                Surat, Gujarat, India
              </h3>
              <p>
                Rooted in Surat, supplying wholesale and retail orders across
                the country.
              </p>
              <a
                className="button button--primary"
                href="https://maps.google.com/?q=Surat%2C+Gujarat%2C+India"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get directions <MapPin size={15} />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
