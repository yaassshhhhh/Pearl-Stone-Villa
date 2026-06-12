import React from 'react';
import './Marquee.css';

const Marquee = () => {
  return (
    <div className="marquee-section">
      <div className="marquee-inner">
        <span className="marquee-item">Private Infinity Pool<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Uninterrupted Lake Views<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Premium Luxury<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Secluded Sanctuary<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Bespoke Experiences<span className="marquee-dot">•</span></span>
        {/* Duplicate for seamless scroll */}
        <span className="marquee-item">Private Infinity Pool<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Uninterrupted Lake Views<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Premium Luxury<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Secluded Sanctuary<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Bespoke Experiences<span className="marquee-dot">•</span></span>
      </div>
    </div>
  );
};

export default Marquee;
