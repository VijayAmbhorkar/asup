import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import { createWhatsAppUrl } from "../../data/asupData.js";
import bannedVideo from "../../assets/videos/banned.mp4";
export default function HeroSection() {
  const { siteData } = useSiteData();
  const { home } = siteData.pageCopy;
  const { whatsappNumber } = siteData.settings;
  const sampleKitUrl = createWhatsAppUrl(
    "Hello ASUP Surat, I would like to request a sample kit for your tableware and food-stick range. Please share the next steps.",
    whatsappNumber,
  );

  return (
    <section
      className="hero-section"
      aria-label="ASUP eco-friendly tableware"
    >
      <div className="hero-left">
        <video
          className="hero-left__video"
          src={bannedVideo}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero-left__content gsap-hero-enter">
          <div className="hero-kicker">
            <span /> {home.heroKicker}
          </div>
          <p className="hero-display" aria-label={home.heroDisplay.join(' ')}>
            {home.heroDisplay.slice(0, 3).map((line) => <span key={line}>{line}</span>)}
            <span>
              {home.heroDisplay[3]}<span className="hero-period">.</span>
            </span>
          </p>
          <p className="hero-left__sub">
            {home.heroSummary}
          </p>
          <div className="hero-actions">
            <a
              className="button button--light"
              href={sampleKitUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request a sample <ArrowRight size={16} />
            </a>
            <Link className="button button--translucent" to="/products">
              Bulk &amp; retail catalogue <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>
                12<span>+</span>
              </strong>
              <span>
                Product
                <br />
                categories
              </span>
            </div>
            <span className="hero-stats__divider" />
            <div className="hero-stat">
              <strong>
                100<span>%</span>
              </strong>
              <span>
                CPCB plastic-ban
                <br />
                compliant range
              </span>
            </div>
          </div>
        </div>
        {/* <span className="hero-left__index">01 / 06 — THE REASON</span> */}
      </div>

      <div
        className="hero-right"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(246, 248, 250, .91) 0%, rgba(246, 248, 250, .67) 45%, rgba(246, 248, 250, .17) 100%), url("${siteData.heroImages.tableware}")`,
        }}
      >
        <div className="hero-right__content gsap-hero-enter">
          <p className="eyebrow">
            <span className="eyebrow__line" /> {home.heroEyebrow}
          </p>
          <h1>{home.heroTitle}</h1>
          <p className="hero-right__summary">{home.heroDescription}</p>
          <Link className="hero-text-link" to="/about">
            Meet ASUP <ArrowRight size={17} />
          </Link>
        </div>
        <span className="hero-right__index">SURAT, GUJARAT · INDIA</span>
      </div>
    </section>
  );
}
