// Updated Navbar.jsx with hover expansion
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";
import Cursor from "./Cursor";

const LEFT_LINKS = [
  { name: "Projects", path: "/" },
  { name: "Services", path: "/projects" }
];

const RIGHT_LINKS = [
  { name: "About", path: "#services" },
  { name: "Contact", path: "#about" }
];

const ALL_LINKS = [...LEFT_LINKS, ...RIGHT_LINKS];

// Helper function to split text into individual letter containers for nav links
const SplitText = ({ text, className = "" }) => {
  return (
    <>
      {text.split('').map((letter, index) => (
        <span key={index} className={`letter-container ${className}`}>
          <span className="letter">{letter}</span>
          <span className="letter-clone">{letter}</span>
        </span>
      ))}
    </>
  );
};

// Helper function to split logo text into individual letter containers
const LogoText = ({ text, className = "" }) => {
  return (
    <>
      {text.split('').map((letter, index) => (
        <span key={index} className={`brand-letter-container ${className}`}>
          <span className="brand-letter">{letter}</span>
          <span className="brand-letter-clone">{letter}</span>
        </span>
      ))}
    </>
  );
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const location = useLocation();
  const navbarRef = useRef(null);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 50);
    }
    
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("fs-menu-open", menuOpen);
    
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleMouseEnter = () => {
    setIsExpanded(true);
  };

  const handleMouseLeave = () => {
    setIsExpanded(false);
  };

  return (
    <>
      <Cursor />
      <header 
        ref={navbarRef}
        className={`fs-navbar ${scrolled ? "fs-navbar--scrolled" : "fs-navbar--top"} ${isExpanded ? "fs-navbar--expanded" : ""}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="fs-navbar__inner">
          {/* Left Navigation Links */}
          <div className="fs-nav-section fs-nav-section--left">
            <nav className="fs-nav">
              <ul className="fs-nav__list">
                {LEFT_LINKS.map((link) => (
                  <li className="fs-nav__item" key={link.name}>
                    <Link
                      to={link.path}
                      className="fs-link"
                      onClick={closeMenu}
                    >
                      <SplitText text={link.name} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Centered Logo */}
          <div className="fs-nav-section fs-nav-section--center">
            <Link to="/" className="fs-brand" aria-label="FlipStudio home">
              <div className="brand-flip">
                <LogoText text="FLIP" />
              </div>
              <div className="brand-studio">
                <LogoText text="STUDIO" />
              </div>
            </Link>
          </div>

          {/* Right Navigation Links */}
          <div className="fs-nav-section fs-nav-section--right">
            <nav className="fs-nav">
              <ul className="fs-nav__list">
                {RIGHT_LINKS.map((link) => (
                  <li className="fs-nav__item" key={link.name}>
                    <Link
                      to={link.path}
                      className="fs-link"
                      onClick={closeMenu}
                    >
                      <SplitText text={link.name} />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={`fs-hamburger ${menuOpen ? "is-active" : ""}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <div className="hamburger-box">
              <div className="hamburger-inner"></div>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fs-mobile-menu ${menuOpen ? "is-active" : ""}`}>
        <div className="fs-mobile-menu__content">
          <button 
            className="fs-mobile-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
          
          <nav className="fs-mobile-nav">
            <ul className="fs-mobile-menu__list">
              {ALL_LINKS.map((link) => (
                <li className="fs-mobile-menu__item" key={link.name}>
                  <Link
                    to={link.path}
                    className="fs-mobile-link"
                    onClick={closeMenu}
                  >
                    <SplitText text={link.name} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}