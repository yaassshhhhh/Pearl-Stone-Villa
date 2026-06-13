import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './VillaTour.css';
import exteriorImg from '../../assets/hero-nashik.jpg';

gsap.registerPlugin(ScrollTrigger);

const interiors = [
  '/gallery/pearl1.jpeg',
  '/gallery/pearl2.jpeg',
  '/gallery/pearl3.jpeg',
  '/gallery/pearl4.jpeg',
  '/gallery/pearl5.jpeg',
  '/gallery/pearl6.jpeg'
];

const VillaTour = () => {
  const containerRef = useRef(null);
  const exteriorRef = useRef(null);
  const interiorRefs = useRef([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Create a master timeline linked to the scroll trigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=4000', // 4000px of scrolling for the whole sequence
          pin: true,
          scrub: 1, // smooth scrubbing
          anticipatePin: 1
        }
      });

      // 1. Zoom into exterior and fade out overlay text
      tl.addLabel("zoom");
      
      tl.to(exteriorRef.current, {
        scale: 5,
        opacity: 0,
        duration: 1.5,
        ease: 'power2.inOut'
      }, "zoom");

      tl.to('.vt-overlay', {
        opacity: 0,
        scale: 1.5,
        duration: 0.8,
        ease: 'power1.inOut'
      }, "zoom");

      // 2. Sequence interior images
      interiorRefs.current.forEach((img, i) => {
        // Fade in and subtly scale up
        tl.to(img, {
          opacity: 1,
          scale: 1, 
          duration: 0.8,
          ease: 'power1.inOut'
        });

        // Add a small pause to hold the image
        tl.to({}, { duration: 0.4 });

        // Fade out and continue scaling slightly (unless it's the last image)
        if (i !== interiorRefs.current.length - 1) {
          tl.to(img, {
            opacity: 0,
            scale: 1.05,
            duration: 0.8,
            ease: 'power1.inOut'
          });
        }
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="villa-tour-section" ref={containerRef}>
      <div className="vt-wrapper">
        <img 
          src={exteriorImg} 
          alt="Villa Exterior" 
          className="vt-exterior" 
          ref={exteriorRef} 
        />
        
        {interiors.map((src, idx) => (
          <img 
            key={idx}
            src={src} 
            alt={`Villa Interior ${idx + 1}`} 
            className="vt-interior"
            ref={el => interiorRefs.current[idx] = el} 
          />
        ))}

        <div className="vt-overlay">
           <h2 className="vt-text">Step Inside</h2>
           <div className="vt-scroll-indicator">Scroll down to explore</div>
        </div>
      </div>
    </section>
  );
};

export default VillaTour;
