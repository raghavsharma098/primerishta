"use client";
import React from "react";
import { Swiper, SwiperProps } from "swiper/react";
import { Pagination, Navigation } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css/thumbs";

const CustomSwiper = ({ children, ...props }: SwiperProps) => {
  return (
    <Swiper
      spaceBetween={10}
      slidesPerView={1}
      centeredSlides={true}
      modules={[Pagination, Navigation]}
      {...props}
    >
      {children}
    </Swiper>
  );
};

export default CustomSwiper;
