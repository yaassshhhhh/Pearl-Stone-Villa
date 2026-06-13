import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Navbar.css';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuActive, setMenuActive] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // Handle hash scrolling on route change
    if (location.hash) {
      setTimeout(() => {
        const element = document.getElementById(location.hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  useEffect(() => {
    // Initial entrance animation
    gsap.fromTo('nav', 
      { y: -60, opacity: 0 }, 
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 2.5 }
    );

    // Scroll behavior
    const trigger = ScrollTrigger.create({
      start: 'top -80',
      onUpdate: self => {
        if (self.direction === 1 || self.progress > 0) {
          setIsScrolled(true);
        } else {
          setIsScrolled(false);
        }
      }
    });

    return () => trigger.kill();
  }, []);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const closeMenu = () => {
    setMenuActive(false);
  };

  return (
    <>
      <nav id="navbar" className={isScrolled ? 'scrolled' : ''}>
        <Link to="/" className="nav-brand">
          <span className="nav-logo">PEARL STONE</span>
          <span className="nav-subtitle">VILLA · NASHIK</span>
        </Link>
        <div className="nav-links">
          <a href="/#reviews" className="nav-link">Experience</a>
          <a href="/#gallery" className="nav-link">Gallery</a>
          <Link to="/amenities" className="nav-link">Amenities</Link>
          <a href="/#about" className="nav-link">About</a>
        </div>
        <div className="nav-right">
          <a href="https://wa.me/919970001554" target="_blank" rel="noreferrer" className="nav-wa-link">
            <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            +91 99700 01554
          </a>
          <a href="#book" className="nav-btn-book">Book Now</a>
        </div>
        <div className={`hamburger ${menuActive ? 'active' : ''}`} id="hamburger" onClick={toggleMenu}>
          <span></span><span></span><span></span>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div className={`mobile-menu ${menuActive ? 'active' : ''}`} id="mobile-menu">
        <Link to="/" className="nav-link" onClick={closeMenu}>Home</Link>
        <a href="/#reviews" className="nav-link" onClick={closeMenu}>Experience</a>
        <a href="/#gallery" className="nav-link" onClick={closeMenu}>Gallery</a>
        <Link to="/amenities" className="nav-link" onClick={closeMenu}>Amenities</Link>
        <a href="/#about" className="nav-link" onClick={closeMenu}>About</a>
        <a href="/#book" className="nav-link" style={{color: 'var(--color-gold)'}} onClick={closeMenu}>Book Now</a>
      </div>
    </>
  );
};

export default Navbar;
