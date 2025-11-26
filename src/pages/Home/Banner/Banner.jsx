import React, { useRef } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// import required modules
import { Autoplay, Pagination } from 'swiper/modules';

// Slider
import Slider1 from '../../../assets/banner/banner1.png';
import Slider2 from '../../../assets/banner/banner2.png';
import Slider3 from '../../../assets/banner/banner3.png';

const Banner = () => {
  const progressContent = useRef(null);
  const onAutoplayTimeLeft = (s, time) => {
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };
  return (
    <div className="my-5 lg:my-10">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Autoplay, Pagination]}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src={Slider1} alt="Slider Image" className="w-full" />
        </SwiperSlide>
        <SwiperSlide>
          {' '}
          <img src={Slider2} alt="Slider Image" className="w-full" />
        </SwiperSlide>
        <SwiperSlide>
          {' '}
          <img src={Slider3} alt="Slider Image" className="w-full" />
        </SwiperSlide>

        <div className="autoplay-progress" slot="container-end">
          <span ref={progressContent}></span>
        </div>
      </Swiper>
    </div>
  );
};

export default Banner;
