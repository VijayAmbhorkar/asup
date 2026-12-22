import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { PiYoutubeLogoBold } from "react-icons/pi";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import { createWhatsAppUrl } from "../../data/asupData.js";
import Logo from "../../assets/brand/asup-logo.webp";

const subscriptionSubject = "New ASUP Subscriber";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [feedback, setFeedback] = useState(null);
  const { siteData } = useSiteData();
  const { settings, navigation, footerCategories } = siteData;
  const wholesaleWhatsAppUrl = createWhatsAppUrl(
    "Hello ASUP Surat, please share your product catalogue, availability and bulk carton details.",
    settings.whatsappNumber,
  );

  function handleSubscribe(event) {
    event.preventDefault();
    const subscriberEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscriberEmail)) {
      setFeedback({
        status: "error",
        message: "Enter a valid email address to subscribe.",
      });
      return;
    }

    setFeedback({
      status: "success",
      message: `Subscribed! Your inquiry email has been queued for ${settings.adminEmail}.`,
      email: subscriberEmail,
    });
    setEmail("");

    void fetch(settings.newsletterEndpoint, {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: subscriberEmail,
        _subject: subscriptionSubject,
        _captcha: "false",
      }),
    }).catch(() => {});
  }

  const mailtoUrl = feedback?.email
    ? `mailto:${settings.adminEmail}?subject=ASUP%20Product%20Enquiry&body=Please%20send%20the%20ASUP%20product%20catalogue%20to%20${encodeURIComponent(feedback.email)}`
    : null;

  return (
    <footer className="site-footer">
      <div className="footer-newsletter">
        <div className="footer-newsletter__copy">
          <span className="footer-newsletter__icon">
            <Mail size={18} />
          </span>
          <div>
            <p className="footer-newsletter__eyebrow">Stay in the loop</p>
            <h2>Subscribe for product updates &amp; news.</h2>
          </div>
        </div>
        <form className="footer-newsletter__form" onSubmit={handleSubscribe}>
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            className="footer-newsletter__input"
            type="email"
            autoComplete="email"
            placeholder="Your email address"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setFeedback(null);
            }}
            required
          />
          <button className="footer-newsletter__button" type="submit">
            Subscribe <ArrowRight size={16} />
          </button>
        </form>
        {feedback && (
          <p
            className={`footer-newsletter__feedback footer-newsletter__feedback--${feedback.status}`}
            role={feedback.status === "error" ? "alert" : "status"}
          >
            {feedback.message}
            {mailtoUrl && (
              <a className="footer-newsletter__email-link" href={mailtoUrl}>
                Or send directly via Email App <ArrowRight size={13} />
              </a>
            )}
          </p>
        )}
      </div>

      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand brand--footer" to="/" aria-label="ASUP home">
            <img
              src={Logo}
              alt="ASUP - Alternative To Single Use Plastic"
              className="brand-icon"
              id="footer-logo"
              width="100"
              height="31"
              loading="lazy"
              decoding="async"
            />
          </Link>
          <p>
            ASUP, an initiative by the Zero Group of Companies, manufactures
            innovative, eco-friendly alternatives to single-use
            plastic—empowering food services, retail, e-commerce, and corporate
            brands across India and beyond.
          </p>
          <div className="footer-socials" aria-label="Social links">
            <a
              href="https://www.instagram.com/"
              aria-label="ASUP Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={17} />
            </a>
            <a
              href="https://www.facebook.com/"
              aria-label="ASUP Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook size={17} />
            </a>
            <a
              href="https://www.linkedin.com/"
              aria-label="ASUP YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <PiYoutubeLogoBold size={17} />
            </a>
            <a
              href="https://www.linkedin.com/"
              aria-label="ASUP LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={17} />
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Quick links</h3>
          {navigation.map((item) =>
            item.label === "Our Categories" ? null : (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ),
          )}
        </div>

        <div className="footer-column footer-column--categories">
          <h3>Our categories</h3>
          {footerCategories.map((category) => (
            <Link key={category.to} to={category.to}>
              {category.label}
            </Link>
          ))}
        </div>
        <div className="footer-column footer-contact">
          <h3>Our Location</h3>
          <p>
            <MapPin size={16} /> Zero House , Z-476, Laxminarayan industries
            park,BRC Compound,Udhna, Surat,Gujarat 394210
          </p>
          <p className="footer-contact__detail">
            Manufacturing and supply enquiries for wholesale and retail orders
            across India.
          </p>
          <a
            className="footer-contact__whatsapp"
            href={wholesaleWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} /> WhatsApp for product enquiries{" "}
            <ArrowRight size={14} />
          </a>
          {/* <span className="footer-compliance">
            <span /> CPCB &amp; GPCB plastic-ban compliant range
          </span> */}
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2026 ASUP. All Rights Reserved. Manufactured &amp; Distributed from
          Surat, Gujarat, India.
        </p>
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
