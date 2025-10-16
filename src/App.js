import React, { useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import CoverPage from './pages/CoverPage';
import QuotesPage from './pages/QuotesPage';
import CouplePage from './pages/CouplePage';
import AkadPage from './pages/AkadPage';
import ResepsiPage from './pages/ResepsiPage';
import GalleryPage from './pages/GalleryPage';
import RekeningPage from './pages/RekeningPage';
import Navbar from './components/Navbar';
import './App.css';

export default function App() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false); // awalnya tidak main
  const location = useLocation();

  const toggleMusic = () => {
    if (audioRef.current) {
      if (playing) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setPlaying(!playing);
    }
  };

  // tombol “Open Invitation” di CoverPage akan memanggil fungsi ini
  const startMusic = () => {
    if (audioRef.current && !playing) {
      audioRef.current.play().catch(() => {});
      setPlaying(true);
    }
  };

  const isCoverPage = location.pathname === '/';

  return (
    <div className="app">
      {/* Musik Global */}
      <audio ref={audioRef} loop>
        <source src="/bgm.mp3" type="audio/mp3" />
      </audio>

      {/* Tombol Musik Global */}
      {!isCoverPage && (
        <div className="music-control global-music">
          <button onClick={toggleMusic}>
            {playing ? '🔊' : '🔇'}
          </button>
        </div>
      )}

      {/* Routing */}
      <Routes>
        {/* di CoverPage kita kirim fungsi startMusic */}
        <Route path="/" element={<CoverPage onOpenInvitation={startMusic} />} />
        <Route path="/quotes" element={<QuotesPage />} />
        <Route path="/couple" element={<CouplePage />} />
        <Route path="/akad" element={<AkadPage />} />
        <Route path="/resepsi" element={<ResepsiPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/rekening" element={<RekeningPage />} />
      </Routes>

      {/* Navbar tidak tampil di CoverPage */}
      {!isCoverPage && <Navbar />}
    </div>
  );
}
