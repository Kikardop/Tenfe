"use client"; // Esto fuerza a que el componente se ejecute en el cliente

import React from 'react';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

export default function Carrusel() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    imageHeight: "h-64",
    imageWidth: "w-full"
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
            <img src={image.src} alt={image.alt} className={`${settings.imageWidth} ${settings.imageHeight} object-cover rounded-lg`} />
          </div>
        ))}
      </Slider>
    </div>
  );
}