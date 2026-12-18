import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Link } from "react-router-dom";
import { useSiteData } from "../../context/SiteDataContext.jsx";
import {
  createWhatsAppUrl,
  HERO_RIGHT_SLIDES,
  unsplashImage,
} from "../../data/asupData.js";
import bannedVideo from "../../assets/videos/banned.mp4";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function HeroSection() {
  const { siteData } = useSiteData();
  const { home } = siteData.pageCopy;
  const { whatsappNumber } = siteData.settings;
  const sampleKitUrl = createWhatsAppUrl(
    "Hello ASUP Surat, I would like to request a sample kit for your tableware and food-stick range. Please share the next steps.",
    whatsappNumber,
  );

  return (
    <section className="hero-section" aria-label="ASUP eco-friendly tableware">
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
          <p className="hero-display" aria-label={home.heroDisplay.join(" ")}>
            {home.heroDisplay.slice(0, 3).map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span>
              {home.heroDisplay[3]}
              <span className="hero-period">.</span>
            </span>
          </p>
          <p className="hero-left__sub">{home.heroSummary}</p>
          <div className="hero-actions">
            {/* <a
              className="button button--light"
              href={sampleKitUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Request sample Kit
              <ArrowRight size={16} />
            </a> */}
            <Link className="button button--light" to="/contact">
              Get Enquiry <ArrowUpRight size={16} />
            </Link>
            {/* <Link className="button button--translucent" to="/products">
              Bulk &amp; retail catalogue <ArrowUpRight size={15} />
            </Link> */}
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <strong>
                20<span>+</span>
              </strong>
              <span>
                Product
                <br />
                range
              </span>
            </div>
            <span className="hero-stats__divider" />
            <div className="hero-stat">
              <strong>
                100<span>+</span>
              </strong>
              <span>
                Compliant
                <br />
                range products
              </span>
            </div>
            <span className="hero-stats__divider" />
            <div className="hero-stat">
              <strong>
                1000<span>+</span>
              </strong>
              <span>
                B2B & HoReCa <br /> Clients Served
              </span>
            </div>
            <span className="hero-stats__divider" />
            <div className="hero-stat">
              <strong>
                10M<span>+</span>
              </strong>
              <span>
                UNITS — Monthly <br /> Supply Capacity
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-right">
        <Swiper
          className="hero-right__slider"
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={750}
          autoplay={{ delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true }}
          loop
          pagination={{ clickable: true }}
        >
          {HERO_RIGHT_SLIDES.map((slide, index) => {
            const Heading = index === 0 ? "h1" : "h2";

            return (
              <SwiperSlide
                className="hero-right__slide"
                key={slide.badge}
                role="group"
                aria-label={`${index + 1} of ${HERO_RIGHT_SLIDES.length}: ${slide.imageAlt}`}
                style={{
                  backgroundImage: `linear-gradient(90deg, rgb(246 248 250 / 65%) 0%, rgb(246 248 250 / 60%) 45%, rgb(246 248 250 / 0%) 100%),  url("${unsplashImage(slide.image, 1200)}")`,
                }}
              >
                <div className="hero-right__content">
                  <p className="eyebrow">
                    <span className="eyebrow__line" /> {slide.badge}
                  </p>
                  <Heading>{slide.title}</Heading>
                  <p className="hero-right__summary">{slide.description}</p>
                  <Link className="hero-text-link" to="/categories/cutlery">
                    Meet ASUP <ArrowRight size={17} />
                  </Link>
                </div>
                <span className="hero-right__index">
                  SURAT, GUJARAT · INDIA
                </span>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
    </section>
  );
}
