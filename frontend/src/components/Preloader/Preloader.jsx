import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './Preloader.css';

const Preloader = ({ onComplete }) => {
  const preloaderRef = useRef(null);
  const logoRef = useRef(null);
  const lineRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const tlPreload = gsap.timeline({
      onComplete: () => {
        setTimeout(() => {
          gsap.to(preloaderRef.current, { 
            yPercent: -100, 
            duration: 1, 
            ease: 'power3.inOut',
            onComplete: onComplete 
          });
        }, 1000);
      }
    });

    tlPreload.to(logoRef.current, { opacity: 1, y: 0, duration: 1, ease: 'power2.out' })
             .to(lineRef.current, { width: '100%', duration: 1.5, ease: 'power2.inOut' }, "-=0.5")
             .to(subRef.current, { opacity: 1, duration: 0.5 }, "-=0.5");

  }, [onComplete]);

  return (
    <div id="preloader" ref={preloaderRef}>
      <div className="preloader-logo" ref={logoRef} style={{ opacity: 0 }}>WATERFRONT</div>
      <div className="preloader-line-container">
        <div className="preloader-line" ref={lineRef}></div>
      </div>
      <div className="preloader-subtitle" ref={subRef} style={{ opacity: 0 }}>Lonavala · Pawna Lake</div>
    </div>
  );
};

export default Preloader;
