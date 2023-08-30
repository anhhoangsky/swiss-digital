import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import React from 'react';
import type { Settings } from 'react-slick';
import Slider from 'react-slick';

import { NextArrow } from '@/icons';
import type { FCC } from '@/types';

interface Props {}

const data = [
  { img: '/images/common/ship.png' },
  { img: '/images/common/ship.png' },
  { img: '/images/common/ship.png' },
  { img: '/images/common/ship.png' },
  { img: '/images/common/ship.png' },
];
function CustomPrevArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div
      onClick={onClick}
      className="absolute bottom-0 left-0 top-0 z-10 flex w-20 items-center justify-center bg-black bg-opacity-25"
    >
      <NextArrow />
    </div>
  );
}

function CustomNextArrow(props: any) {
  const { className, style, onClick } = props;
  return (
    <div
      onClick={onClick}
      className="absolute bottom-0 right-0 top-0 z-10 flex w-20 rotate-180 items-center justify-center bg-black bg-opacity-25"
    >
      <NextArrow />
    </div>
  );
}

const TokenDetailSlider: FCC<Props> = () => {
  const settings: Settings = {
    className: 'center',
    centerMode: true,
    infinite: true,
    centerPadding: '0px',
    slidesToShow: 1,
    slidesToScroll: 1,
    speed: 500,
    nextArrow: <CustomNextArrow />,
    prevArrow: <CustomPrevArrow />,
    responsive: [
      {
        breakpoint: 1408,
        settings: {
          centerPadding: '0px',
          centerMode: false,
          nextArrow: undefined,
          prevArrow: undefined,
        },
      },
    ],
  };
  return (
    <>
      <Slider {...settings}>
        {data.map((item, i) => (
          <img key={i} src={item.img} alt="" />
        ))}
      </Slider>
    </>
  );
};

export default TokenDetailSlider;
