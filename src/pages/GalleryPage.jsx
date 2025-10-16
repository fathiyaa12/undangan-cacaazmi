// src/pages/GalleryPage.jsx
import React from 'react';
import Slider from 'react-slick';
import './GalleryPage.css';
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

// import foto
import foto1 from '../assets/foto1.jpg';
import foto2 from '../assets/foto2.jpg';
import foto3 from '../assets/foto3.jpg';
import foto4 from '../assets/foto4.jpg';

// import video
import bgVideo from '../assets/bg-video.mp4';

// custom arrow component
const NextArrow = ({ onClick }) => (
  <div className="custom-arrow next" onClick={onClick}>
    <FaChevronRight />
  </div>
);

const PrevArrow = ({ onClick }) => (
  <div className="custom-arrow prev" onClick={onClick}>
    <FaChevronLeft />
  </div>
);

const GalleryPage = () => {
  const settings = {
    dots: true,            
    infinite: true,        
    speed: 500,
    slidesToShow: 1,       
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,   
    arrows: true,          
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />
  };

  return (
    <div className="gallery-page">
      {/* video background */}
      <video className="bg-video" autoPlay loop muted playsInline>
        <source src={bgVideo} type="video/mp4" />
      </video>

  <h2 aria-hidden="true"></h2>
      <div className="gallery-slider">
        <Slider {...settings}>
          <div><img src={foto1} alt="Foto 1" /></div>
          <div><img src={foto2} alt="Foto 2" /></div>
          <div><img src={foto3} alt="Foto 3" /></div>
          <div><img src={foto4} alt="Foto 4" /></div>
        </Slider>
      </div>
    </div>
  );
};

export default GalleryPage;
