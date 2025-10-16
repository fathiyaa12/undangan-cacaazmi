import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CoverPage.css';
import backgroundVideo from '../assets/background.mp4'; // ganti sesuai file mp4

export default function CoverPage({ onOpenInvitation }) {
  const navigate = useNavigate();

  const handleOpen = () => {
    if (onOpenInvitation) onOpenInvitation(); // mulai musik
    navigate('/quotes'); // lanjut ke halaman berikutnya
  };

  return (
    <div className="cover-page">
      {/* 🎥 Video Background */}
      <video
        className="background-video"
        src={backgroundVideo}
        autoPlay
        muted
        playsInline
      />

      {/* Tombol saja */}
      <div className="cover-content">
        <button
          className="open-button"
          onClick={handleOpen}
        >
          Open Invitation
        </button>
      </div>
    </div>
  );
}
