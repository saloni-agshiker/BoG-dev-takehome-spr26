"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Kewl() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-primary text-white gap-5">
      {/* 
      Write something unique about you here! 
      It could be a club you're part of, a weird skill you have, or something special that happened to you.
      Feel free to put links, images, whatever! 
      Don't worry about styling- we aren't grading you on this- it's just to get to know you better! :) 
      */}
      {/* Gallery feature to display different slides of information about me. All images are stored under public/slides */}
      <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={20}
        navigation
        pagination={{ clickable: true }}
        className="w-full max-w-7xl"
      >
      <SwiperSlide className="flex justify-center">
        <Image src="/cool_slides/slide1.png" alt="" className="w-full max-h-[90vh] object-contain"/>
      </SwiperSlide>
      <SwiperSlide className="flex justify-center">
        <Image src="/cool_slides/slide2.png" alt="" className="w-full max-h-[90vh] object-contain"/>
      </SwiperSlide>
      <SwiperSlide className="flex justify-center">
        <Image src="/cool_slides/slide3.png" alt="" className="w-full max-h-[90vh] object-contain"/>
      </SwiperSlide>
      <SwiperSlide className="flex justify-center">
        <Image src="/cool_slides/slide4.png" alt="" className="w-full max-h-[90vh] object-contain"/>
      </SwiperSlide>
      <SwiperSlide className="flex justify-center">
        <Image src="/cool_slides/slide5.png" alt="" className="w-full max-h-[90vh] object-contain"/>
      </SwiperSlide>
      <SwiperSlide className="flex justify-center">
        <Image src="/cool_slides/slide6.png" alt="" className="w-full max-h-[90vh] object-contain"/>
      </SwiperSlide>
    </Swiper>

    {/* Swiper styles */}
    <style jsx global>{`
      .swiper-button-next,
      .swiper-button-prev {
        color: black;
      }

      .swiper-pagination-bullet {
        background: black;
        opacity: 0.5;
      }

      .swiper-pagination-bullet-active {
        opacity: 1;
      }
    `}</style>
    </div>
  );
}
