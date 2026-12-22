import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import CountryCodePhoneInput from "../components/common/CountryCodePhoneInput.jsx";
import Breadcrumb from "../components/common/Breadcrumb.jsx";
import { useSiteData } from "../context/SiteDataContext.jsx";
import { createWhatsAppUrl } from "../data/asupData.js";
import useGsapScroll from "../hooks/useGsapScroll.js";
import usePageSeo from "../hooks/usePageSeo.js";
import { validateMobileNumber } from "../utils/validation.js";
import "../styles/contact.css";

export default function Contact() {
  const pageRef = useRef(null);
  const { siteData } = useSiteData();
  const { settings, productCategories, pageCopy } = siteData;
  const { whatsappNumber, adminEmail } = settings;
  const contactCopy = pageCopy.contact;
  const adminPhoneDisplay = `+${whatsappNumber.slice(0, 2)} ${whatsappNumber.slice(2, 7)} ${whatsappNumber.slice(7)}`;

  const [phone, setPhone] = useState({ dialCode: "+91", phone: "" });
  const [phoneError, setPhoneError] = useState("");
  const [confirmationUrl, setConfirmationUrl] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useGsapScroll(pageRef);
  usePageSeo({
    title: contactCopy.title,
    description: contactCopy.description,
    canonicalPath: "/contact",
  });

  function updatePhone(nextPhone) {
    setPhone(nextPhone);
    setSubmitted(false);
    setConfirmationUrl("");
    if (validateMobileNumber(nextPhone.dialCode, nextPhone.phone)) {
      setPhoneError("");
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const cleanPhone = validateMobileNumber(phone.dialCode, phone.phone);
    if (!cleanPhone) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError("");

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name")?.trim() ?? "";
    const business = formData.get("business")?.trim() ?? "";
    const category = formData.get("productInterest")?.trim() ?? "";
    const message = formData.get("message")?.trim() ?? "";

    const messageLines = [
      "Hello ASUP Surat, I would like to submit an inquiry:",
      name && `• Name: ${name}`,
      business && `• Business / Shop: ${business}`,
      `• Mobile: ${phone.dialCode} ${cleanPhone}`,
      category && `• Product Category: ${category}`,
      message && `• Requirement / Message: ${message}`,
    ].filter(Boolean);

    const whatsappUrl = createWhatsAppUrl(
      messageLines.join("\n"),
      whatsappNumber,
    );

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setConfirmationUrl(whatsappUrl);
    setSubmitted(true);
  }

  return (
    <div className="contact-page" ref={pageRef}>
      <section className="contact-hero">
        <div className="container">
          <Breadcrumb
            items={[{ label: "Home", to: "/" }, { label: "Contact Us" }]}
          />
          <p className="eyebrow gsap-fade-up">
            <span className="eyebrow__line" /> Surat, Gujarat · India
          </p>
          <h1 className="gsap-fade-up">
            Get in Touch for Bulk Orders, Samples &amp; Retail Packs
          </h1>
          <p className="gsap-fade-up">
            Reach our Surat, Gujarat team directly on WhatsApp or send your
            requirement below for quick dispatch across India.
          </p>
        </div>
      </section>

      <section className="contact-main-section section-pad">
        <div className="container contact-main-grid">
          <aside
            className="contact-info-card gsap-from-left"
            aria-labelledby="contact-info-title"
          >
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" /> Talk to our team
            </p>
            <h2 id="contact-info-title">Direct contact from Surat.</h2>
            <p className="contact-info-card__intro">
              For product specifications, availability and dispatch questions,
              tell us what you need and where it is going.
            </p>

            <div className="contact-info-list">
              <article className="contact-info-item">
                <span className="contact-info-item__icon">
                  <MapPin size={19} />
                </span>
                <div>
                  <h3>Surat Headquarters &amp; Warehouse</h3>
                  <p>Surat, Gujarat, India</p>
                  <span>Pan-India B2B &amp; D2C dispatch</span>
                </div>
              </article>
              <article className="contact-info-item">
                <span className="contact-info-item__icon">
                  <MessageCircle size={19} />
                </span>
                <div>
                  <h3>Direct WhatsApp &amp; Call</h3>
                  <a href={`tel:+${whatsappNumber}`}>{adminPhoneDisplay}</a>
                  <a
                    className="contact-info-item__action"
                    href={createWhatsAppUrl(
                      "Hello ASUP Surat, I have a general product enquiry. Please help me with availability and dispatch.",
                      whatsappNumber,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat Now on WhatsApp <ArrowUpRight size={14} />
                  </a>
                </div>
              </article>
              <article className="contact-info-item">
                <span className="contact-info-item__icon">
                  <Mail size={19} />
                </span>
                <div>
                  <h3>Business Email</h3>
                  <a href={`mailto:${adminEmail}`}>{adminEmail}</a>
                </div>
              </article>
              <article className="contact-info-item">
                <span className="contact-info-item__icon">
                  <Clock3 size={19} />
                </span>
                <div>
                  <h3>Working Hours</h3>
                  <p>Mon – Sat: 9:30 AM – 7:30 PM IST</p>
                </div>
              </article>
            </div>

            <div className="contact-compliance">
              <ShieldCheck size={18} />
              <span>100% CPCB &amp; GPCB Plastic-Ban Compliant Supplier</span>
            </div>
          </aside>

          <div className="contact-form-card gsap-from-right">
            <div className="contact-form-card__heading">
              <p className="eyebrow">
                <span className="eyebrow__line" /> We usually reply during
                business hours
              </p>
              <h2>Send Your Enquiry</h2>
              <p>
                Share a few details and WhatsApp will open with your enquiry
                ready to send.
              </p>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              onChange={() => {
                setSubmitted(false);
                setConfirmationUrl("");
              }}
            >
              <div className="contact-form__grid">
                <label>
                  Full Name
                  <input
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                </label>
                <label>
                  <span className="contact-form__label-copy">
                    Business / Shop Name <span>(Optional)</span>
                  </span>
                  <input
                    name="business"
                    type="text"
                    placeholder="Business or shop name"
                    autoComplete="organization"
                  />
                </label>
                <div className="contact-form__phone">
                  <CountryCodePhoneInput
                    id="contact-phone"
                    name="phone"
                    value={phone}
                    onChange={updatePhone}
                    phoneError={phoneError}
                  />
                </div>
                <label className="contact-form__full">
                  Product Interest
                  <select name="productInterest" defaultValue="" required>
                    <option value="" disabled>
                      Select a product
                    </option>
                    {productCategories.map(({ name }) => (
                      <option key={name} value={name}>
                        {name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="contact-form__full">
                  Your Message
                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Share sizes, quantity, delivery city or any other details"
                    required
                  />
                </label>
              </div>
              <button
                className="button button--primary contact-form__submit"
                type="submit"
              >
                Send Enquiry on WhatsApp <ArrowUpRight size={16} />
              </button>
              {submitted && (
                <p className="contact-form__feedback" role="status">
                  Your enquiry is ready. If WhatsApp did not open,{" "}
                  <a
                    href={confirmationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    continue to WhatsApp
                  </a>
                  .
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <section
        className="contact-map-section container"
        aria-labelledby="contact-map-title"
      >
        <div className="contact-map-section__heading gsap-fade-up">
          <p className="eyebrow">
            <span className="eyebrow__line" /> Find our dispatch base
          </p>
          <h2 id="contact-map-title">ASUP in Surat, Gujarat</h2>
        </div>
        <div className="contact-map gsap-fade-up">
          {/* <iframe
            src="https://www.google.com/maps?q=Surat,Gujarat,India&output=embed"
            title="Map showing Surat, Gujarat, India"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          /> */}

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1860.4761819786545!2d72.85570103882945!3d21.154293946593555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0502a2f609333%3A0x75f9f7b046ae7ad6!2sSwasthik%20Twp%2C%20Navagam%2C%20Surat%2C%20Gujarat%20394210!5e0!3m2!1sen!2sin!4v1797923327634!5m2!1sen!2sin"
            wtitle="Map showing Surat, Gujarat, India"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <div className="contact-map__address">
            <span>
              <MapPin size={17} />
              <strong>ASUP — Surat, Gujarat, India</strong>
            </span>
            <a
              href="https://www.google.com/maps?q=Surat,Gujarat,India"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
