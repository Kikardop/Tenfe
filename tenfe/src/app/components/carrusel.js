"use client";

import React from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import Image from 'next/image';

export default function Carrusel() {
  const settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 500,
    autoplaySpeed: 3000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  const images = [
    "/Carrusel/personas felices.jpg",
    "/Carrusel/tren 1.jpg",
    "/Carrusel/tren 2.jpeg",
  ];

  return (
    <div className="carousel-container" style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="slide">
            <Image
              src={image}
              alt={`Slide ${index + 1}`}
              width={400}
              height={300}
              unoptimized={true} //Evita la optimización de Next.js para imágenes locales
              style={{
                width: "100%",
                height: "300px",
                objectFit: "cover",
                borderRadius: "8px"
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
}
