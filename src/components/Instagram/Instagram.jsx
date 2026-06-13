import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Instagram.css';

gsap.registerPlugin(ScrollTrigger);

const Instagram = () => {
  useEffect(() => {
    gsap.from('.insta-item', {
      scale: 0.9, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'back.out(1.5)',
      scrollTrigger: { trigger: '.insta-grid', start: 'top 85%' }
    });
  }, []);

  const items = Array(6).fill(null);

  return (
    <section className="insta-section">
      <div style={{paddingTop: '100px'}}>
        <span className="section-label">Follow Our Story</span>
        <p className="section-body" style={{margin: '0 auto'}}>@pearlstonevilla on Instagram</p>
      </div>
      
      <div className="insta-grid">
        {items.map((_, i) => (
          <a key={i} href="https://www.instagram.com/pearlstonevilla" target="_blank" rel="noreferrer" className="insta-item">
            <span className="placeholder-tag">📷</span>
            <div className="insta-overlay">
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              <span>Follow @pearlstonevilla</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Instagram;
