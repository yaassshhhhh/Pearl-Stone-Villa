import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Gallery.css';

gsap.registerPlugin(ScrollTrigger);

const galleryData = [
  { src: '/gallery/pearl1.jpeg', title: 'The Infinity Pool' },
  { src: '/gallery/pearl2.jpeg', title: 'Lakeside Bliss' },
  { src: '/gallery/pearl3.jpeg', title: 'Modern Architecture' },
  { src: '/gallery/pearl4.jpeg', title: 'Sunset Views' },
  { src: '/gallery/pearl5.jpeg', title: 'Elegant Interiors' },
  { src: '/gallery/pearl6.jpeg', title: 'Twilight Evenings' },
];

const Gallery = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Header Animation
      gsap.from('.gallery-header .section-label, .gallery-header .section-headline', {
        y: 30, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });

      // Gallery Cards Fade In
      gsap.from('.gallery-accordion-card', {
        y: 50, opacity: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.gallery-accordion-container', start: 'top 75%' }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="gallery-section" id="gallery" ref={sectionRef}>
      <div className="gallery-header">
        <span className="section-label">The Villa</span>
        <h2 className="section-headline">Every corner tells a story</h2>
      </div>
      
      <div className="gallery-accordion-container">
        {galleryData.map((item, index) => (
          <div className="gallery-accordion-card" key={index}>
            <div className="accordion-card-bg" style={{ backgroundImage: `url(${item.src})` }}></div>
            <div className="accordion-card-overlay">
              <div className="accordion-card-content">
                <span className="accordion-num">0{index + 1}</span>
                <h3 className="accordion-title">{item.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
