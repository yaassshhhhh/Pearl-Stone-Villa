import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import VanillaTilt from 'vanilla-tilt';
import './Features.css';

gsap.registerPlugin(ScrollTrigger);

const Features = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    // Vanilla Tilt
    if (window.innerWidth > 768 && cardsRef.current.length > 0) {
      VanillaTilt.init(cardsRef.current, {
        max: 5,
        speed: 400,
        perspective: 1500,
        glare: true,
        "max-glare": 0.05
      });
    }

    // Section Header Animation
    gsap.from('.features-header', {
      y: 40, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.features-section', start: 'top 80%' }
    });

    // GSAP Animation for Cards
    gsap.from('.feature-card', {
      y: 60, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.features-section', start: 'top 75%' }
    });
  }, []);

  const setCardRef = (el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  };

  return (
    <section className="section features-section">
      <div className="features-bg-pattern"></div>
      <div className="features-header">
        <span className="section-label">Why Pearl Stone Villa</span>
      </div>
      
      <div className="features-grid">
        {/* Card 1 */}
        <div className="glass-card feature-card" ref={setCardRef}>
          <svg className="feature-icon" viewBox="0 0 24 24"><path d="M2 12C2 12 5 8 12 8C19 8 22 12 22 12" /><path d="M2 16C2 16 5 12 12 12C19 12 22 16 22 16" /><path d="M2 20C2 20 5 16 12 16C19 16 22 20 22 20" /></svg>
          <h3 className="feature-title">Infinity Edge Pool</h3>
          <p className="feature-desc">Merge seamlessly with nature as the pool disappears into the horizon.</p>
        </div>
        {/* Card 2 */}
        <div className="glass-card feature-card" ref={setCardRef}>
          <svg className="feature-icon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.93 4.93l1.41 1.41"/><path d="M17.66 17.66l1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M6.34 17.66l-1.41 1.41"/><path d="M19.07 4.93l-1.41 1.41"/></svg>
          <h3 className="feature-title">Unobstructed Sunset Views</h3>
          <p className="feature-desc">Watch the sky turn gold every evening from your private lawn or poolside.</p>
        </div>
        {/* Card 3 */}
        <div className="glass-card feature-card" ref={setCardRef}>
          <svg className="feature-icon" viewBox="0 0 24 24"><path d="M11 20A7 7 0 0 1 4 13V4a7 7 0 0 1 7 7v9z"/><path d="M11 20a7 7 0 0 0 7-7v-9a7 7 0 0 0-7 7v9z"/></svg>
          <h3 className="feature-title">Manicured Private Lawn</h3>
          <p className="feature-desc">Sprawling green outdoors perfect for gatherings, celebrations, or quiet mornings.</p>
        </div>
        {/* Card 4 */}
        <div className="glass-card feature-card" ref={setCardRef}>
          <svg className="feature-icon" viewBox="0 0 24 24"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>
          <h3 className="feature-title">Ensuite Bedrooms</h3>
          <p className="feature-desc">Each bedroom offers lake-facing views, premium linen, and complete privacy.</p>
        </div>
        {/* Card 5 */}
        <div className="glass-card feature-card" ref={setCardRef}>
          <svg className="feature-icon" viewBox="0 0 24 24"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"/><line x1="6" y1="17" x2="18" y2="17"/></svg>
          <h3 className="feature-title">Fully Equipped Kitchen</h3>
          <p className="feature-desc">Bring your chef or cook your own meals in a modern, well-stocked kitchen.</p>
        </div>
        {/* Card 6 */}
        <div className="glass-card feature-card" ref={setCardRef}>
          <svg className="feature-icon" viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>
          <h3 className="feature-title">Dedicated Concierge</h3>
          <p className="feature-desc">Our team is available around the clock to make your stay completely effortless.</p>
        </div>
      </div>
    </section>
  );
};

export default Features;
