import React from 'react';
import './Marquee.css';

const Marquee = () => {
  return (
    <div className="marquee-section">
      <div className="marquee-inner">
        <span className="marquee-item">Private Pool<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Scenic Views<span className="marquee-dot">•</span></span>
        <span className="marquee-item">High-Speed Wifi<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Fully Equipped Kitchen<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Bonfire & BBQ<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Air Conditioning<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Dedicated Workspace<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Entertainment<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Family Friendly<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Free Parking<span className="marquee-dot">•</span></span>
        <span className="marquee-item">24/7 Caretaker<span className="marquee-dot">•</span></span>
        {/* Duplicate for seamless scroll */}
        <span className="marquee-item">Private Pool<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Scenic Views<span className="marquee-dot">•</span></span>
        <span className="marquee-item">High-Speed Wifi<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Fully Equipped Kitchen<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Bonfire & BBQ<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Air Conditioning<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Dedicated Workspace<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Entertainment<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Family Friendly<span className="marquee-dot">•</span></span>
        <span className="marquee-item">Free Parking<span className="marquee-dot">•</span></span>
        <span className="marquee-item">24/7 Caretaker<span className="marquee-dot">•</span></span>
      </div>
    </div>
  );
};

export default Marquee;
