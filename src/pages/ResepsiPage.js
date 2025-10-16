// src/pages/ResepsiPage.jsx
import React, { useEffect, useState } from 'react';
import './ResepsiPage.css';
import { FaMapMarkerAlt } from 'react-icons/fa'; 
import resepsiVideo from '../assets/resepsi.mp4'; 

const ResepsiPage = () => {
  const [showIcon, setShowIcon] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIcon(true);
    }, 3000); // muncul setelah 2 detik

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="resepsi-page">
      <a 
        href="https://maps.app.goo.gl/BEC6nTKN2EaEVKvV7?g_st=ipc" 
        target="_blank" 
        rel="noopener noreferrer" 
        className={`location-icon ${showIcon ? 'show' : ''}`}
      >
        <FaMapMarkerAlt />
      </a>

      <video 
        className="resepsi-video"
        src={resepsiVideo}
        autoPlay
        muted
        playsInline
        controls={false}
      />
    </div>
  );
};

export default ResepsiPage;
