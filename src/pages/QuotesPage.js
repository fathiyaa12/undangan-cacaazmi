// QuotesPage.js
import React from 'react';
import './QuotesPage.css';
import quotesVideo from '../assets/quotes.mp4';

export default function QuotesPage() {
  return (
    <div className="quotes-page">
      <video
        className="quotes-video"
        src={quotesVideo}
        autoPlay
        muted
        playsInline
        // tanpa loop
      />
    </div>
  );
}
