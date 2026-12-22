import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import { MARQUEE_SAMPLE_IMAGES, resolveImageUrl } from "../../data/asupData.js";
import VideoModal from "../common/VideoModal.jsx";
export default function MarqueeVideoSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  const renderImages = (trackName) =>
    MARQUEE_SAMPLE_IMAGES.map((item, index) => (
      <figure
        className="asup-image-marquee__item"
        key={`${trackName}-${item.caption}-${index}`}
      >
        <img
          src={resolveImageUrl(item.image, 560)}
          alt={item.alt}
          loading="lazy"
          decoding="async"
        />
      </figure>
    ));

  return (
    <section className="marquee-container">
      <h2 className="our-clients-title">Our Client</h2>
      <p className="our-clients-headline">Trusted by Cafes, Caterers &amp; Food Brands Across India</p>
      <div className="asup-image-marquee" aria-label="ASUP product range">
        <div className="asup-image-marquee__rail">
          <div className="asup-image-marquee__track">
            {renderImages("primary")}
          </div>
          <div
            className="asup-image-marquee__track asup-image-marquee__track--duplicate"
            aria-hidden="true"
          >
            {renderImages("duplicate")}
          </div>
        </div>
      </div>

      <div className="video-showcase container gsap-fade-up">
        <div className="video-showcase__image">
          <img
            src="https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1800&q=85"
            alt="Eco-friendly wooden cutlery prepared for food service"
            loading="lazy"
            decoding="async"
          />
          <div className="video-showcase__shade" />
          <div className="video-showcase__content">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" /> A closer look at ASUP
            </p>
            <h2>
              See how ASUP cutlery &amp; food sticks are manufactured in Surat,
              Gujarat.
            </h2>
            <button
              className="video-play"
              type="button"
              onClick={() => setVideoOpen(true)}
              aria-label="Play sample video"
            >
              <Play size={22} fill="currentColor" />
            </button>
            <button
              className="video-showcase__caption"
              type="button"
              onClick={() => setVideoOpen(true)}
            >
              See how ASUP cutlery &amp; food sticks are made in Surat{" "}
              <ArrowRight size={16} />
            </button>
          </div>
          <span className="video-showcase__corner">ASUP / SURAT, INDIA</span>
        </div>
      </div>

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
