import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { CATEGORY_TESTIMONIALS, resolveImageUrl } from '../../data/asupData.js';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import '../../styles/category-testimonials.css';

// Swiper loop mode with centeredSlides and slidesPerView=3 needs at least 6 slides
// to transition smoothly in both directions without blank gaps or locked buttons.
const MIN_LOOP_SLIDES = 6;

function buildLoopSlides(items) {
  if (!items.length) return [];
  if (items.length >= MIN_LOOP_SLIDES) {
    return items.map((item) => ({ ...item, slideKey: item.id }));
  }

  const repeatCount = Math.ceil(MIN_LOOP_SLIDES / items.length);
  const slides = [];
  for (let round = 0; round < repeatCount; round += 1) {
    items.forEach((item) => {
      slides.push({ ...item, slideKey: `${item.id}-loop-${round}` });
    });
  }
  return slides;
}

export default function CategoryTestimonials({ categorySlug, activeSubFilter }) {
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  const slides = useMemo(() => {
    const filterKey =
      activeSubFilter && activeSubFilter !== 'all' ? activeSubFilter : categorySlug;
    const rawTestimonials =
      CATEGORY_TESTIMONIALS[filterKey]
      || CATEGORY_TESTIMONIALS[categorySlug]
      || CATEGORY_TESTIMONIALS.default;
    return buildLoopSlides(rawTestimonials);
  }, [activeSubFilter, categorySlug]);

  const sliderKey = `${categorySlug}-${activeSubFilter || 'all'}`;

  return (
    <section className="category-testimonials" aria-labelledby="category-testimonials-title">
      <div className="container">
        <h2 id="category-testimonials-title">Testimonials</h2>
        <div className="category-testimonials__wrapper">
          <button
            ref={setPrevEl}
            type="button"
            className="category-testimonials__nav category-testimonials__nav--prev"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} strokeWidth={1.8} aria-hidden="true" />
          </button>

          <Swiper
            key={sliderKey}
            className="category-testimonials__swiper"
            modules={[Autoplay, Navigation, Pagination]}
            loop
            centeredSlides
            watchSlidesProgress
            observer
            observeParents
            spaceBetween={24}
            speed={700}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{ clickable: true }}
            navigation={{
              prevEl,
              nextEl,
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 16 },
              768: { slidesPerView: 2, spaceBetween: 20 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
          >
            {slides.map((item) => (
              <SwiperSlide key={item.slideKey}>
                <article className="category-testimonial-card">
                  <span className="category-testimonial-card__quote" aria-hidden="true">“</span>
                  <img
                    src={resolveImageUrl(item.avatar, 180)}
                    alt={item.authorName}
                    loading="lazy"
                    decoding="async"
                  />
                  <p>{item.quote}</p>
                  <div className="category-testimonial-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={17}
                        fill={index < item.rating ? 'currentColor' : 'none'}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <h3>{item.authorName}</h3>
                  <span className="category-testimonial-card__role">{item.authorRole}</span>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            ref={setNextEl}
            type="button"
            className="category-testimonials__nav category-testimonials__nav--next"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
