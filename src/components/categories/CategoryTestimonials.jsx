import { Star } from 'lucide-react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { CATEGORY_TESTIMONIALS, unsplashImage } from '../../data/asupData.js';
import 'swiper/css';
import 'swiper/css/pagination';
import '../../styles/category-testimonials.css';

function resolveAvatar(avatar) {
  if (!avatar) return '';
  if (avatar.startsWith('http') || avatar.startsWith('/')) return avatar;
  return unsplashImage(avatar, 180);
}

export default function CategoryTestimonials({ categorySlug, activeSubFilter }) {
  const testimonials =
    CATEGORY_TESTIMONIALS[activeSubFilter && activeSubFilter !== 'all' ? activeSubFilter : categorySlug]
    || CATEGORY_TESTIMONIALS[categorySlug]
    || CATEGORY_TESTIMONIALS.default;

  return (
    <section className="category-testimonials" aria-labelledby="category-testimonials-title">
      <div className="container">
        <h2 id="category-testimonials-title">Testimonials</h2>
        <Swiper
          className="category-testimonials__swiper"
          modules={[Autoplay, Navigation, Pagination]}
          loop
          centeredSlides
          spaceBetween={24}
          speed={700}
          // autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          pagination={{ clickable: true }}
          navigation
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <article className="category-testimonial-card">
                <span className="category-testimonial-card__quote" aria-hidden="true">“</span>
                <img src={resolveAvatar(item.avatar)} alt={item.authorName} loading="lazy" />
                <p>{item.quote}</p>
                <div className="category-testimonial-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={17} fill={index < item.rating ? 'currentColor' : 'none'} />
                  ))}
                </div>
                <h3>{item.authorName}</h3>
                <span className="category-testimonial-card__role">{item.authorRole}</span>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
