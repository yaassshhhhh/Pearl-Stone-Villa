import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Amenities.css';

gsap.registerPlugin(ScrollTrigger);

const Amenities = () => {
  const amenitiesList = [
    "Infinity Edge Pool", "Private Lake Access", "Panoramic Sunset Views",
    "Manicured Lawn (5000 sq ft)", "Fully Equipped Modern Kitchen", "4 Ensuite Bedrooms",
    "Smart TVs in All Rooms", "High-Speed WiFi", "Dedicated Parking (8+ vehicles)",
    "Outdoor BBQ & Bonfire Area", "Gazebo / Outdoor Seating", "Indoor & Outdoor Dining Spaces",
    "In-villa Projector Setup", "Caretaker On-Site", "24/7 Guest Support",
    "Security & CCTV", "Generator Backup", "Pet-Friendly (on request)"
  ];

  useEffect(() => {
    // Header Animation
    gsap.from('.amenities-section .section-label, .amenities-section .section-headline', {
      y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.amenities-section', start: 'top 80%' }
    });

    // List Animation
    gsap.from('.amenity-item', {
      x: -40, opacity: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out',
      scrollTrigger: { trigger: '.amenities-list', start: 'top 80%' }
    });

    // Visual Animation
    gsap.from('.amenities-img, .amenities-stat-box', {
      scale: 0.95, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
      scrollTrigger: { trigger: '.amenities-visual', start: 'top 80%' }
    });
  }, []);

  return (
    <section className="section amenities-section" id="amenities">
      <span className="section-label">Amenities</span>
      <h2 className="section-headline" style={{fontSize: '42px'}}>Everything you need. Nothing you don't.</h2>
      
      <div className="amenities-grid">
        <div className="amenities-list">
          {amenitiesList.map((item, index) => (
            <div className="amenity-item" key={index}>
              <svg className="amenity-icon" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" fill="none"/></svg>
              {item}
            </div>
          ))}
        </div>
        
        <div className="amenities-visual">
          <div className="amenities-img">
            <span className="placeholder-tag">📷 [Aerial View of Villa]</span>
          </div>
          <div className="amenities-stats-row">
            <div className="amenities-stat-box">
              <div className="a-stat-val">5,000 sq ft</div>
              <div className="a-stat-label">Private Property</div>
            </div>
            <div className="amenities-stat-box">
              <div className="a-stat-val">Direct</div>
              <div className="a-stat-label">Lake Access</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Amenities;
