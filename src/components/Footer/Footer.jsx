import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="f-logo">PEARL STONE</span>
          <span style={{fontFamily: 'var(--font-accent)', color: 'var(--color-gold)', fontSize: '14px', letterSpacing: '0.2em', display: 'block', marginBottom: '5px'}}>VILLA</span>
          <span className="f-sub">Where the Lake Meets Luxury</span>
          <div className="social-icons">
            <a href="https://www.instagram.com/pearlstonevilla" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="ig-grad" x1="20%" y1="100%" x2="80%" y2="0%">
                    <stop offset="0%" stopColor="#fd5949" />
                    <stop offset="50%" stopColor="#d6249f" />
                    <stop offset="100%" stopColor="#285AEB" />
                  </linearGradient>
                  <radialGradient id="ig-grad-yellow" cx="30%" cy="100%" r="50%">
                    <stop offset="0%" stopColor="#fdf497" />
                    <stop offset="50%" stopColor="#fdf497" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <rect width="24" height="24" rx="5" fill="url(#ig-grad)" />
                <rect width="24" height="24" rx="5" fill="url(#ig-grad-yellow)" />
                <path d="M16 3H8C5.239 3 3 5.239 3 8v8c0 2.761 2.239 5 5 5h8c2.761 0 5-2.239 5-5V8c0-2.761-2.239-5-5-5zm3 13c0 1.654-1.346 3-3 3H8c-1.654 0-3-1.346-3-3V8c0-1.654 1.346-3 3-3h8c1.654 0 3 1.346 3 3v8zm-7-9c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4zm0 6c-1.103 0-2-.897-2-2s.897-2 2-2 2 .897 2 2-.897 2-2 2zm3.834-5.233c-.001-.828-.673-1.5-1.501-1.501-.827.001-1.5.673-1.501 1.501.001.828.673 1.5 1.501 1.501.828-.001 1.5-.673 1.501-1.501z" fill="white"/>
              </svg>
            </a>
            <a href="https://wa.me/919970001554" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <svg viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.004 2c-5.466 0-9.91 4.48-9.91 10.016 0 1.758.455 3.447 1.32 4.954L2.016 22l5.124-1.365a9.88 9.88 0 004.864 1.272h.004c5.462 0 9.908-4.48 9.908-10.017C21.916 6.41 17.47 2 12.004 2z" fill="#25D366" />
                <path d="M17.473 14.382c-.298-.15-1.76-.868-2.032-.968-.273-.1-.472-.15-.67.15-.198.3-.768.967-.942 1.165-.172.198-.346.223-.643.074-.297-.15-1.256-.463-2.39-1.475-.884-.788-1.482-1.76-1.654-2.058-.173-.3-.02-.458.13-.606.133-.133.297-.347.445-.52.148-.174.198-.298.297-.497.1-.198.05-.371-.024-.52-.075-.15-.67-1.613-.917-2.208-.242-.58-.488-.5-.67-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.075-.792.373-.272.298-1.04 1.016-1.04 2.479 0 1.463 1.066 2.875 1.214 3.074.148.198 2.096 3.2 5.078 4.487.71.306 1.263.489 1.695.625.712.227 1.36.195 1.872.118.57-.085 1.758-.72 2.006-1.414.248-.694.248-1.288.173-1.413-.075-.124-.273-.198-.57-.347z" fill="white"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div>
          <div className="f-title">NAVIGATE</div>
          <div className="f-links">
            <a href="/">Home</a>
            <a href="/#reviews">Experience</a>
            <a href="/#gallery">Gallery</a>
            <Link to="/amenities">Amenities</Link>
            <a href="/#location">Location</a>
            <a href="/#book">Book Now</a>
          </div>
        </div>
        
        <div>
          <div className="f-title">CONNECT</div>
          <div className="f-links">
            <a href="tel:+919970001554">+91 99700 01554</a>
            <a href="https://wa.me/919970001554" target="_blank" rel="noreferrer">wa.me/919970001554</a>
            <a href="https://www.instagram.com/pearlstonevilla" target="_blank" rel="noreferrer">@pearlstonevilla</a>
            <span>Nashik,<br/>Maharashtra</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <span>© 2026 Pearl Stone Villa. All Rights Reserved.</span>
        <span>Designed by TRUECODE.AI</span>
      </div>
    </footer>
  );
};

export default Footer;
