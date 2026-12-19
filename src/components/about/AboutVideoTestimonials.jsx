import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CirclePause, CirclePlay } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Autoplay, Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { ABOUT_VIDEO_TESTIMONIALS, resolveImageUrl } from '../../data/asupData.js';
import 'swiper/css';
import '../../styles/about-testimonials.css';

const ICON_HIDE_DELAY_MS = 1000;

/**
 * Reusable Deep Navy + Warm Amber video testimonial slider used on About and Categories pages.
 */
export default function AboutVideoTestimonials({
  items = ABOUT_VIDEO_TESTIMONIALS,
  sliderKey = 'default',
  title = 'Testimonials',
}) {
  const slideItems = Array.isArray(items) && items.length ? items : ABOUT_VIDEO_TESTIMONIALS;
  const swiperRef = useRef(null);
  const videoRefs = useRef([]);
  const iconTimerRef = useRef(null);

  const [playingIndex, setPlayingIndex] = useState(null);
  const [interactedSlides, setInteractedSlides] = useState({});
  const [iconOverlay, setIconOverlay] = useState(null);

  const clearIconTimer = useCallback(() => {
    if (iconTimerRef.current !== null) {
      window.clearTimeout(iconTimerRef.current);
      iconTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearIconTimer(), [clearIconTimer]);

  const pauseAllVideos = useCallback(
    (exceptIndex = -1, resetOverlay = false) => {
      videoRefs.current.forEach((video, index) => {
        if (video && index !== exceptIndex && !video.paused) {
          video.pause();
        }
      });

      if (exceptIndex < 0) {
        setPlayingIndex(null);

        if (resetOverlay) {
          clearIconTimer();
          setIconOverlay(null);
        }
      }
    },
    [clearIconTimer],
  );

  // Reset playback and overlay state cleanly whenever the category/sub-filter changes
  useEffect(() => {
    pauseAllVideos(-1, true);
    setInteractedSlides({});
  }, [sliderKey, pauseAllVideos]);

  const showTransientIcon = useCallback(
    (index, action) => {
      clearIconTimer();

      setIconOverlay({ index, action, visible: true });

      iconTimerRef.current = window.setTimeout(() => {
        setIconOverlay((current) =>
          current && current.index === index
            ? { ...current, visible: false }
            : current,
        );

        iconTimerRef.current = null;
      }, ICON_HIDE_DELAY_MS);
    },
    [clearIconTimer],
  );

  const toggleVideo = useCallback(
    async (index) => {
      const video = videoRefs.current[index];
      if (!video) return;

      setInteractedSlides((prev) =>
        prev[index] ? prev : { ...prev, [index]: true },
      );

      if (video.paused) {
        pauseAllVideos(index);

        try {
          await video.play();
          setPlayingIndex(index);
          swiperRef.current?.autoplay?.stop();
          showTransientIcon(index, 'play');
        } catch {
          setPlayingIndex(null);
          showTransientIcon(index, 'pause');
        }
      } else {
        video.pause();
        setPlayingIndex(null);
        swiperRef.current?.autoplay?.start();
        showTransientIcon(index, 'pause');
      }
    },
    [pauseAllVideos, showTransientIcon],
  );

  const handleVideoEnded = useCallback(
    (index) => {
      setPlayingIndex((current) => (current === index ? null : current));
      clearIconTimer();
      setIconOverlay(null);
      swiperRef.current?.autoplay?.start();
    },
    [clearIconTimer],
  );

  if (!slideItems.length) return null;

  return (
    <section
      className="about-video-testimonials"
      aria-labelledby="about-video-testimonials-title"
    >
      <div className="about-video-testimonials__shell">
        <h2 id="about-video-testimonials-title">{title}</h2>

        <Swiper
          key={sliderKey}
          className="about-video-testimonials__swiper"
          modules={[Autoplay, Navigation]}
          loop={slideItems.length > 1}
          speed={700}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={() => {
            pauseAllVideos(-1, true);
            swiperRef.current?.autoplay?.start();
          }}
        >
          {slideItems.map((item, index) => {
            const isPlaying = playingIndex === index;
            const hasInteracted = Boolean(interactedSlides[index]);
            const isCurrentOverlay = iconOverlay?.index === index;

            const isIconVisible = isCurrentOverlay
              ? iconOverlay.visible
              : !hasInteracted;

            const iconAction = isCurrentOverlay
              ? iconOverlay.action
              : isPlaying
                ? 'pause'
                : 'play';

            return (
              <SwiperSlide key={`${sliderKey}-${item.id}`}>
                <article className="about-video-testimonial">
                  {/* Left: Video Player */}
                  <div
                    className="about-video-testimonial__video"
                    onClick={() => toggleVideo(index)}
                  >
                    <video
                      ref={(element) => {
                        videoRefs.current[index] = element;
                      }}
                      src={item.videoSrc}
                      poster={resolveImageUrl(item.posterImage, 900)}
                      muted={false}
                      playsInline
                      preload="metadata"
                      onEnded={() => handleVideoEnded(index)}
                    />

                    <button
                      type="button"
                      className={`about-video-testimonial__play${
                        isIconVisible
                          ? ' about-video-testimonial__play--visible'
                          : ' about-video-testimonial__play--hidden'
                      }`}
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleVideo(index);
                      }}
                      aria-label={
                        isPlaying
                          ? 'Pause testimonial video'
                          : 'Play testimonial video'
                      }
                    >
                      {iconAction === 'pause' ? (
                        <CirclePause size={42} aria-hidden="true" />
                      ) : (
                        <CirclePlay size={42} aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Middle: Warm Amber Stacked Impact Metrics Strip */}
                  <div className="about-video-testimonial__stats">
                    {item.stats.map((stat) => (
                      <div key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Right: Client Quote, Author & Story Link */}
                  <div className="about-video-testimonial__story">
                    <blockquote>“{item.quote}”</blockquote>

                    <div className="about-video-testimonial__author">
                      <img
                        src={resolveImageUrl(item.authorAvatar, 160)}
                        alt={item.authorName}
                        loading="lazy"
                        decoding="async"
                      />

                      <div>
                        <strong>{item.authorName}</strong>
                        <span>{item.authorRole}</span>
                      </div>
                    </div>

                    <Link to={item.storyLink}>
                      Client Story
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>

        {/* Bottom Centered White Square Arrow Buttons */}
        <div
          className="about-video-testimonials__controls"
          aria-label="Video testimonial navigation"
        >
          <button
            type="button"
            className="about-testi-prev"
            aria-label="Previous testimonial"
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="about-testi-next"
            aria-label="Next testimonial"
            onClick={() => swiperRef.current?.slideNext()}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
