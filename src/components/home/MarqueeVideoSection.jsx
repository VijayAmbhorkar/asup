import { ArrowRight, Play } from "lucide-react";
import { useState } from "react";
import VideoModal from "../common/VideoModal.jsx";

const marqueePhrases = [
  "100% CPCB COMPLIANT",
  "HOT GRAVY & CHAI SAFE",
  "PAN-INDIA BULK DISPATCH FROM SURAT",
  "FACTORY-DIRECT SUPPLY",
  "SPLINTER-FREE FINISH",
  "100% FOOD-GRADE & CHEMICAL-FREE",
  "ZERO PLASTIC, ZERO COATING",
  "STURDY & LEAK-PROOF DESIGN",
  "SPLINTER-FREE SMOOTH EDGES",
  "BIODEGRADABLE & HOME COMPOSTABLE",
  "LOW MOQ & CUSTOM BRANDING AVAILABLE",
  "DIRECT MANUFACTURER PRICING",
  "FAST PAN-INDIA LOGISTICS FROM SURAT",
  "READY STOCK FOR CATERERS & DISTRIBUTORS",
  "EXPORT-GRADE PACKAGING STANDARDS",
];

export default function MarqueeVideoSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  // Seamless loop ke liye phrases ko 2 exact sets mein duplicate kiya hai
  const tickerItems = [...marqueePhrases, ...marqueePhrases];

  return (
    <section className="marquee-video">
      <div className="asup-marquee" aria-label="ASUP product benefits">
        <div className="asup-marquee__track" aria-hidden="true">
          {tickerItems.map((phrase, index) => (
            <span className="asup-marquee__item" key={`${phrase}-${index}`}>
              • {phrase}
            </span>
          ))}
        </div>
      </div>

      {/* <div className="video-showcase container gsap-fade-up">
        <div className="video-showcase__image">
          <img src="https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1800&q=85" alt="Tableware prepared for an Indian meal" loading="lazy" />
          <div className="video-showcase__shade" />
          <div className="video-showcase__content">
            <p className="eyebrow eyebrow--light"><span className="eyebrow__line" /> A closer look at ASUP</p>
            <h2>See how ASUP tableware &amp; sticks are manufactured in Surat, Gujarat.</h2>
            <button className="video-play" type="button" onClick={() => setVideoOpen(true)} aria-label="Play sample video"><Play size={22} fill="currentColor" /></button>
            <button className="video-showcase__caption" type="button" onClick={() => setVideoOpen(true)}>See how ASUP tableware &amp; sticks are made in Surat <ArrowRight size={16} /></button>
          </div>
          <span className="video-showcase__corner">ASUP / SURAT, INDIA</span>
        </div>
      </div> */}

      <VideoModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </section>
  );
}
