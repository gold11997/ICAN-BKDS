"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* Top info bar */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>📍 Bonny Island, Rivers State, Nigeria</span>
          <a href="https://icanig.org" target="_blank" rel="noopener noreferrer" className="topbar-link">
            🌐 Visit ICAN National: icanig.org →
          </a>
        </div>
      </div>

      <header className={`navbar-header ${isScrolled ? "scrolled glass" : ""}`}>
        <div className="container navbar-container">
          {/* Logo */}
          <Link href="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center' }}>
            <div className="logo-icon" style={{ position: 'relative', width: '120px', height: '60px' }}>
              <Image src="/images/ican-logo-new.jpg" alt="ICAN Logo" fill style={{ objectFit: 'contain' }} priority />
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className={`navbar-links ${isMobileMenuOpen ? "mobile-open" : ""}`}>
            <Link href="/" className="nav-link" onClick={closeMenu}>Home</Link>

            <div className="dropdown">
              <button className="nav-link dropdown-toggle">About Us ▾</button>
              <div className="dropdown-menu glass">
                <Link href="/about-us" className="dropdown-item" onClick={closeMenu}>Who We Are</Link>
                <Link href="/about-us#excos" className="dropdown-item" onClick={closeMenu}>Executive Committee</Link>
                <Link href="/about-us#past-chairmen" className="dropdown-item" onClick={closeMenu}>Past Chairmen</Link>
              </div>
            </div>

            <div className="dropdown">
              <button className="nav-link dropdown-toggle">Members ▾</button>
              <div className="dropdown-menu glass">
                <Link href="/register" className="dropdown-item" onClick={closeMenu}>Official Register</Link>
                <Link href="/membership" className="dropdown-item" onClick={closeMenu}>Member Login</Link>
                <Link href="/members" className="dropdown-item" onClick={closeMenu}>Portal Directory</Link>
              </div>
            </div>

            <div className="dropdown">
              <button className="nav-link dropdown-toggle">Portal ▾</button>
              <div className="dropdown-menu glass">
                <Link href="/payments" className="dropdown-item" onClick={closeMenu}>Make Payment</Link>
                <Link href="/evoting" className="dropdown-item" onClick={closeMenu}>E-Voting</Link>
                <Link href="/dashboard" className="dropdown-item" onClick={closeMenu}>My Dashboard</Link>
              </div>
            </div>

            <Link href="/insight" className="nav-link" onClick={closeMenu}>Insight & Media</Link>
            <Link href="/contact-us" className="nav-link" onClick={closeMenu}>Contact</Link>

            <div className="mobile-only-btn">
              <Link href="/membership" className="btn btn-primary" onClick={closeMenu}>Member Login</Link>
            </div>
          </nav>

          <div className="navbar-actions">
            <a href="https://icanig.org" target="_blank" rel="noopener noreferrer" className="ican-link desktop-only-btn">
              ICAN National ↗
            </a>
            <Link href="/membership" className="btn btn-primary desktop-only-btn">Member Login</Link>
            <button
              className={`mobile-menu-btn ${isMobileMenuOpen ? "open" : ""}`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile overlay */}
      {isMobileMenuOpen && <div className="mobile-overlay" onClick={closeMenu}></div>}
    </>
  );
}
