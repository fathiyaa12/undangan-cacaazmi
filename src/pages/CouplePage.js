// src/pages/CouplePage.jsx
import React, { useEffect, useState } from 'react';
import './CouplePage.css';
import coupleVideo from '../assets/couple.mp4'; 
import instagramIcon from '../assets/instagram.png'; // logo instagram

const CouplePage = () => {
  const [showIcons, setShowIcons] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIcons(true);
    }, 3000); // muncul setelah 3 detik

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="couple-page">
      <video 
        className="couple-video"
        src={coupleVideo}
        autoPlay
        muted
        playsInline
        controls={false}
      />

      {/* Instagram icons di atas video */}
      <div className={`instagram-links ${showIcons ? 'show' : ''}`}>
        <a 
          href="https://www.instagram.com/salsabilaputrilbs?igsh=MWh2eGc5cWs1eG1kcw==" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <img src={instagramIcon} alt="Instagram Khairul Azmi Lubis" />
        </a>
      </div>

      <div className={`instagram-links1 ${showIcons ? 'show' : ''}`}>
        <a 
          href="https://www.instagram.com/khairulazmi.lubis?igsh=MTBlcmgwbGNrZHl6MQ==" 
          target="_blank" 
          rel="noopener noreferrer"
        >
          <img src={instagramIcon} alt="Instagram Salsabila Putri Lubis" />
        </a>
      </div>
    </div>
  );
};

export default CouplePage;
