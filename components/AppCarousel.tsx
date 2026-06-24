"use client";

import Slider from "react-slick";
import React from "react";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface AppCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  slidesToShow?: number;
  autoplay?: boolean;
  autoplaySpeed?: number;
  infinite?: boolean;
  showArrows?: boolean;
}

export default function AppCarousel<T>({
  items,
  renderItem,
  slidesToShow = 3,
  autoplay = true,
  autoplaySpeed = 3000,
  infinite = true,
  showArrows = true,
}: AppCarouselProps<T>) {
  const settings = {
    dots: false,
    infinite,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    autoplay,
    autoplaySpeed,
    arrows: showArrows,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <Slider {...settings}>
      {items.map((item, index) => (
        <div key={index} className="px-2">
          {renderItem(item, index)}
        </div>
      ))}
    </Slider>
  );
}
