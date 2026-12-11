import { ArrowRight, Play } from 'lucide-react';
import { useState } from 'react';
import VideoModal from '../common/VideoModal.jsx';

const marqueePhrases = [
  '100% CPCB COMPLIANT',
  'HOT GRAVY & CHAI SAFE',
  'PAN-INDIA BULK DISPATCH FROM SURAT',
  'FACTORY-DIRECT SUPPLY',
  'SPLINTER-FREE FINISH',
];

export default function MarqueeVideoSection() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="marquee-video">
      <div className="asup-marquee" aria-label="ASUP product benefits">
        <div className="asup-marquee__rail" aria-hidden="true">
          {[0, 1].map((track) => (
            <div className="asup-marquee__track" key={track}>
              {[0, 1, 2].map((repeat) => (
                <span className="asup-marquee__phrase" key={repeat}>
                  {marqueePhrases.map((phrase) => <span key={phrase}>• {phrase}</span>)}
                </span>
              ))}
            </div>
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
