import React, { useState } from "react";
import "./RekeningPage.css";
import rekeningVideo from "../assets/rekening.mp4"; // ✅ pastikan path benar

export default function RekeningPage() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const daftarRekening = [
    {
      bank: "Bank BSI",
      nomor: "7327435878",
      nama: "A.N. Salsabila Putri Lubis",
      logo: "/logo-bsi.png",
    },
    {
      bank: "Bank Mandiri",
      nomor: "1060018080179",
      nama: "A.N. Khairul Azmi Lubis",
      logo: "/logo-mandiri.png",
    },
    {
      bank: "Bank BNI",
      nomor: "1979391538",
      nama: "A.N. Khairul Azmi Lubis",
      logo: "/logo-bni.png",
    },
  ];

  const copyToClipboard = (nomor, index) => {
    navigator.clipboard.writeText(nomor);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="page">
      {/* ✅ Background video */}
      <video
        className="background-video"
        src={rekeningVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* ✅ Overlay agar teks tetap terbaca */}
      <div className="overlay"></div>

      {/* ✅ Judul & deskripsi */}
      <div className="judul-container">
        <h1 className="judul">Amplop Digital</h1>
        <p className="subtext">
          Doa restu Anda merupakan karunia yang sangat berarti bagi kami.
          <br />
          Dan jika memberi adalah ungkapan tanda kasih Anda, Anda dapat memberi
          kado secara <span className="highlight">cashless</span>.
        </p>
      </div>

      {/* ✅ Daftar rekening */}
      <div className="rekening-container">
        {daftarRekening.map((rek, index) => (
          <div key={index} className="card fade-in">
            <img src={rek.logo} alt={rek.bank} className="bank-logo" />
            <div className="info">
              <h2>{rek.bank}</h2>
              <p className="nomor">{rek.nomor}</p>
              <p className="nama">{rek.nama}</p>
            </div>
            <button
              onClick={() => copyToClipboard(rek.nomor, index)}
              className="copy-btn"
            >
              Salin
            </button>
          </div>
        ))}

        {/* ✅ Toast notifikasi */}
        {copiedIndex !== null && (
          <div className="toast">Nomor rekening disalin!</div>
        )}
      </div>
    </div>
  );
}
