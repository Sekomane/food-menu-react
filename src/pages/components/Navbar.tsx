// src/components/Navbar.tsx
import React from 'react';
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <img src={`${process.env.PUBLIC_URL}/logo.png`} alt="Logo" className="logo-img" />
      <div className="logo">Premium restaurant</div>
      <nav className="nav-links">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/menu" className="nav-link">Menu</Link>
        <Link to="/blog" className="nav-link">Blog</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </nav>
      <div className="nav-actions">
        <button className="btn-secondary">👤</button>
        <div className="menu-icon">🛒</div>
      </div>
    </header>
  );
};