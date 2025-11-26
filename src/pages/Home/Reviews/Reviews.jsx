import React, { use } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import ReviewCard from './ReviewCard';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules';

const Reviews = ({ reviewsPromise }) => {
  const reviews = use(reviewsPromise);
  return (
    <div className="my-15 lg:my-25 ">
      <div className="text-center mb-24">
        <h3 className="text-3xl text-center font-bold my-8 text-secondary">
          What our customers are sayings
        </h3>
        <p className="max-w-2xl mx-auto">
          Enhance posture, mobility, and well-being effortlessly with Posture
          Pro. Achieve proper alignment, reduce pain, and strengthen your body
          with ease!
        </p>
      </div>
      <Swiper
        loop={true}
        grabCursor={true}
        centeredSlides={true}
        effect={'coverflow'}
        breakpoints={{
          640: {
            // Tablet
            slidesPerView: 2,
          },
          1024: {
            // Laptop / Desktop
            slidesPerView: 3, // চাইলে 4 করতে পারো
          },
          1400: {
            // Large desktop
            slidesPerView: 4,
          },
        }}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={false}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwipe"
      >
        {reviews.map(review => (
          <SwiperSlide key={review.id}>
            <ReviewCard review={review}></ReviewCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Reviews;
