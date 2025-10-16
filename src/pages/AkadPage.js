// src/pages/AkadPage.jsx
import React from 'react';
import './AkadPage.css';
import akadVideo from '../assets/akad.mp4'; // taruh video di folder assets

const AkadPage = () => {
  return (
    <div className="akad-page">
      <video 
        className="akad-video"
        src={akadVideo}
        autoPlay
        loop
        muted
        playsInline
      />
    </div>
  );
};

export default AkadPage;
