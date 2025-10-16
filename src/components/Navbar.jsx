import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';
import { FaEnvelope, FaHeart, FaCalendarAlt, FaUsers } from 'react-icons/fa';

export default function Navbar() {
  const location = useLocation();

  // Sembunyikan navbar jika di halaman cover
  if (location.pathname === '/') return null;

  return (
    <nav className="navbar-pink">
      <NavLink to="/" className="nav-item">
        <FaEnvelope className="icon" />
        <span>Opening</span>
      </NavLink>

      <NavLink to="/quotes" className="nav-item">
        <FaHeart className="icon" />
        <span>Quotes</span>
      </NavLink>

      <NavLink to="/couple" className="nav-item">
        <FaUsers className="icon" />
        <span>Couple</span>
      </NavLink>

      <NavLink to="/akad" className="nav-item">
        <FaCalendarAlt className="icon" />
        <span>Akad</span>
      </NavLink>

      <NavLink to="/resepsi" className="nav-item">
        <FaCalendarAlt className="icon" />
        <span>Resepsi</span>
      </NavLink>

      <NavLink to="/gallery" className="nav-item">
        <FaUsers className="icon" />
        <span>Gallery</span>
      </NavLink>

      <NavLink to="/rekening" className="nav-item">
        <FaCalendarAlt className="icon" />
        <span>Rekening</span>
      </NavLink>
    </nav>
  );
}
