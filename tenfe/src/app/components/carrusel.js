"use client"; // Esto fuerza a que el componente se ejecute en el cliente

import React from 'react';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from 'next/image';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';

const CustomPrevArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-prev-arrow`}
      style={{ ...style, display: 'block', left: '10px', zIndex: 1 }}
      onClick={onClick}
    >
      <FaArrowLeft className="text-white" size={24} />
    </div>
  );
};

const CustomNextArrow = (props) => {
  const { className, style, onClick } = props;
  return (
    <div
      className={`${className} custom-next-arrow`}
      style={{ ...style, display: 'block', right: '10px', zIndex: 1 }}
      onClick={onClick}
    >
      <FaArrowRight className="text-white" size={24} />
    </div>
  );
};

export default function Carrusel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />
  };

  const images = [
    { src: "/Carrusel/personas felices.jpg", alt: "Imagen 1" },
    { src: "/Carrusel/tren 1.jpg", alt: "Imagen 2" },
    { src: "/Carrusel/tren 2.jpeg", alt: "Imagen 3" }
  ];

  return (
    <div className="w-full mt-4">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="flex justify-center">
            <Image 
              src={image.src} 
              alt={image.alt} 
              width={500} 
              height={380} 
              style={{
                display: 'block',
                margin: '0 auto',
                objectFit: 'cover',
                borderRadius: '10px'
              }} 
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}