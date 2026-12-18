import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CirclePause, CirclePlay } from 'lucide-react';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ABOUT_VIDEO_TESTIMONIALS, unsplashImage } from '../../data/asupData.js';
import 'swiper/css';
import '../../styles/about-testimonials.css';

function resolveImage(image, width = 900) {
  if (!image) return '';
  if (image.startsWith('http') || image.startsWith('/') || image.startsWith('data:')) return image;
  return unsplashImage(image, width);
}

export default function AboutVideoTestimonials() {
  const swiperRef = useRef(null);
  const videoRefs = useRef([]);
  const [playingIndex, setPlayingIndex] = useState(null);

  const pauseAll = (exceptIndex = -1) => {
    videoRefs.current.forEach((video, index) => {
      if (video && index !== exceptIndex) {
        video.pause();
      }
    });
    setPlayingIndex(exceptIndex >= 0 ? exceptIndex : null);
  };

  const toggleVideo = async (index) => {
    const video = videoRefs.current[index];
    if (!video) return;
    if (video.paused) {
      pauseAll(index);
      try {
        await video.play();
        setPlayingIndex(index);
        swiperRef.current?.autoplay?.stop();
      } catch {
        setPlayingIndex(null);
      }
    } else {
      video.pause();
      setPlayingIndex(null);
      swiperRef.current?.autoplay?.start();
    }
  };

  return (
    <section className="about-video-testimonials" aria-labelledby="about-video-testimonials-title">
      <div className="about-video-testimonials__shell">
        <h2 id="about-video-testimonials-title">Testimonials</h2>
        <Swiper
          className="about-video-testimonials__swiper"
          modules={[Autoplay, Navigation]}
          loop
          speed={700}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          navigation={{ prevEl: '.about-testi-prev', nextEl: '.about-testi-next' }}
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={() => {
            pauseAll();
            swiperRef.current?.autoplay?.start();
          }}
        >
          {ABOUT_VIDEO_TESTIMONIALS.map((item, index) => (
            <SwiperSlide key={item.id}>
              <article className="about-video-testimonial">
                <div className="about-video-testimonial__video">
                  <video
                    ref={(element) => { videoRefs.current[index] = element; }}
                    src={item.videoSrc}
                    poster={resolveImage(item.posterImage, 900)}
                    muted={false}
                    playsInline
                    preload="metadata"
                    onPause={() => {
                      if (playingIndex === index) setPlayingIndex(null);
                    }}
                    onEnded={() => {
                      setPlayingIndex(null);
                      swiperRef.current?.autoplay?.start();
                    }}
                  />
                  <button
                    type="button"
                    className="about-video-testimonial__play"
                    onClick={() => toggleVideo(index)}
                    aria-label={playingIndex === index ? 'Pause testimonial video' : 'Play testimonial video'}
                  >
                    {playingIndex === index ? <CirclePause size={42} /> : <CirclePlay size={42} />}
                  </button>
                </div>
                <div className="about-video-testimonial__stats">
                  {item.stats.map((stat) => (
                    <div key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
                <div className="about-video-testimonial__story">
                  <blockquote>“{item.quote}”</blockquote>
                  <div className="about-video-testimonial__author">
                    <img src={resolveImage(item.authorAvatar, 160)} alt={item.authorName} loading="lazy" />
                    <div><strong>{item.authorName}</strong><span>{item.authorRole}</span></div>
                  </div>
                  <a href={item.storyLink}>Client Story <ArrowRight size={15} /></a>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="about-video-testimonials__controls" aria-label="Video testimonial navigation">
          <button type="button" className="about-testi-prev" aria-label="Previous testimonial"><ArrowLeft size={22} /></button>
          <button type="button" className="about-testi-next" aria-label="Next testimonial"><ArrowRight size={22} /></button>
        </div>
      </div>
    </section>
  );
}
