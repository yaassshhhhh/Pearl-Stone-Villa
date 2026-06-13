import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Navigation, Phone, Camera, Map } from 'lucide-react';
import './FindUs.css';
import findUsImage from '../../assets/hero-nashik.jpg';

gsap.registerPlugin(ScrollTrigger);

const FindUs = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main image animation
      gsap.from('.fu-image-main', {
        scale: 1.15,
        opacity: 0,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });

      // Content elements stagger
      gsap.from('.fu-content-wrapper > *', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
      });

      // Stagger items
      gsap.from('.fu-item', {
        x: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
      });

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section className="find-us-section" ref={sectionRef} id="location">
      {/* Background ambient light */}
      <div className="fu-ambient-light"></div>
      
      <div className="find-us-container">
        <div className="fu-grid">
          
          <div className="fu-image-col">
            <a href="https://www.google.com/maps/place/Pearlstone+Villa/@19.8939293,73.674059,675m/data=!3m1!1e3!4m6!3m5!1s0x3bdd930047ab1d65:0x9e96810e998eb2a9!8m2!3d19.8944756!4d73.6763031!16s%2Fg%2F11ym_yxt59?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer" className="fu-image-wrapper" style={{ display: 'block', cursor: 'pointer' }}>
              <img src={findUsImage} alt="The House, After Sundown" className="fu-image-main" />
              <div className="fu-image-overlay"></div>
            </a>
          </div>

          <div className="fu-content-wrapper">
            <div className="section-label-wrapper">
              <span className="section-label-line"></span>
              <span className="section-label">Find Us</span>
            </div>
            <h2 className="fu-title">Your Next Getaway <br/><span className="highlight-text">Awaits</span></h2>
            
            <div className="fu-details">
              <div 
                className="fu-item group" 
                onClick={() => window.open('https://www.google.com/maps/place/Pearlstone+Villa/@19.8939293,73.674059,675m/data=!3m1!1e3!4m6!3m5!1s0x3bdd930047ab1d65:0x9e96810e998eb2a9!8m2!3d19.8944756!4d73.6763031!16s%2Fg%2F11ym_yxt59?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D', '_blank')}
                style={{ cursor: 'pointer' }}
              >
                <div className="fu-icon-box">
                  <MapPin className="fu-icon-lucide" />
                </div>
                <div className="fu-item-content">
                  <div className="fu-item-title">Address</div>
                  <div className="fu-item-desc" style={{ color: 'var(--color-gold)', textDecoration: 'underline' }}>Nashik, <br/>Maharashtra</div>
                </div>
              </div>
              
              <div className="fu-item group">
                <div className="fu-icon-box">
                  <Navigation className="fu-icon-lucide" />
                </div>
                <div className="fu-item-content">
                  <div className="fu-item-title">How To Reach</div>
                  <div className="fu-item-desc">Easily accessible via Mumbai-Nashik Expressway <br/> Connected to major cities</div>
                </div>
              </div>

              <div className="fu-item group">
                <div className="fu-icon-box">
                  <Phone className="fu-icon-lucide" />
                </div>
                <div className="fu-item-content">
                  <div className="fu-item-title">Call Us</div>
                  <a href="tel:+919970001554" className="fu-item-link">+91 99700 01554</a>
                </div>
              </div>

              <div className="fu-item group">
                <div className="fu-icon-box">
                  <Camera className="fu-icon-lucide" />
                </div>
                <div className="fu-item-content">
                  <div className="fu-item-title">Instagram</div>
                  <a href="https://www.instagram.com/pearlstonevilla" target="_blank" rel="noreferrer" className="fu-item-link">@pearlstonevilla</a>
                </div>
              </div>
            </div>

            <a href="https://www.google.com/maps/place/Pearlstone+Villa/@19.8939293,73.674059,675m/data=!3m1!1e3!4m6!3m5!1s0x3bdd930047ab1d65:0x9e96810e998eb2a9!8m2!3d19.8944756!4d73.6763031!16s%2Fg%2F11ym_yxt59?entry=ttu&g_ep=EgoyMDI2MDYxMC4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noreferrer" className="fu-map-btn-modern">
              <span className="btn-text">Open in Google Maps</span>
              <span className="btn-icon-circle"><Map size={18} /></span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FindUs;
