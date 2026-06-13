import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Intro.css';
import villaImage from '../../assets/hero-new.jpg';

gsap.registerPlugin(ScrollTrigger);

const Intro = () => {
  const introRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image reveal animation
      gsap.fromTo('.intro-image-wrapper', 
        {
          y: 50,
          opacity: 0
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 80%'
          }
        }
      );
      
      gsap.to('.intro-image', {
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Intro title text reveal
      gsap.from('.intro-title', {
        y: 30, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.intro-text-wrapper', start: 'top 75%' }
      });

      // Intro paragraphs fade up
      gsap.from('.intro-desc p', {
        y: 20, opacity: 0, duration: 1, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.intro-text-wrapper', start: 'top 65%' }
      });
      
      // Intro line & section label
      gsap.from('.section-header', {
        x: -20, opacity: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.intro-text-wrapper', start: 'top 80%' }
      });

      // Features grid animation
      gsap.from('.feature-item', {
        y: 30, opacity: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.features-grid-container', start: 'top 85%' }
      });

    }, introRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="section intro-section" id="about" ref={introRef}>
      <div className="intro-container">
        
        {/* Top Split Section */}
        <div className="intro-grid">
          <div className="intro-image-container">
            <div className="intro-image-wrapper">
              <img src={villaImage} alt="Pearl Stone Villa" className="intro-image" />
              <div className="image-overlay"></div>
              <div className="image-label">THE HOUSE, BY DAY</div>
            </div>
          </div>

          <div className="intro-text-wrapper">
            <div className="section-header">
              <div className="gold-line" id="intro-line"></div>
              <span className="section-label">THE EXPERIENCE</span>
            </div>
            
            <h2 className="intro-title" id="intro-title" style={{fontSize: '36px'}}>
              Nestled in the serene landscapes of Nashik, Pearl Stone Villa is more than a destination — <span className="italic-text" style={{display: 'block', marginTop: '10px'}}>it is a feeling.</span>
            </h2>
            
            <div className="intro-desc">
              <p>
                Wake up to misty mornings, lush green valleys, and absolute privacy.
              </p>
            </div>

            <div className="intro-stats">
              <div className="stat-item-intro">
                <span className="stat-number-intro">4</span>
                <span className="stat-label-intro">Bedrooms</span>
              </div>
              <div className="stat-divider-intro"></div>
              <div className="stat-item-intro">
                <span className="stat-number-intro">8</span>
                <span className="stat-label-intro">Max Guests</span>
              </div>
              <div className="stat-divider-intro"></div>
              <div className="stat-item-intro">
                <span className="stat-number-intro">∞</span>
                <span className="stat-label-intro">Scenic Views</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Features Grid */}
        <div className="features-grid-container">
          <div className="feature-item">
            <div className="feature-line"></div>
            <h3 className="feature-title">Private pool</h3>
            <p className="feature-desc">A pristine pool to yourselves — perfect for a sunny Nashik afternoon or lit up after dark.</p>
          </div>
          <div className="feature-item">
            <div className="feature-line"></div>
            <h3 className="feature-title">Spacious 4 BHK</h3>
            <p className="feature-desc">Elegantly designed rooms, perfect for a couple's hideaway or a full family retreat.</p>
          </div>
          <div className="feature-item">
            <div className="feature-line"></div>
            <h3 className="feature-title">Valley & Vineyard Views</h3>
            <p className="feature-desc">Floor-to-ceiling glass framing the rolling hills and lush landscapes of Nashik.</p>
          </div>
          <div className="feature-item">
            <div className="feature-line"></div>
            <h3 className="feature-title">Bonfire & BBQ</h3>
            <p className="feature-desc">Chilly Nashik evenings spent around the fire, with a custom grill on request.</p>
          </div>
          <div className="feature-item">
            <div className="feature-line"></div>
            <h3 className="feature-title">Dedicated Caretaker</h3>
            <p className="feature-desc">A warm, local host to settle you in and prepare delicious home-style meals.</p>
          </div>
          <div className="feature-item">
            <div className="feature-line"></div>
            <h3 className="feature-title">Seamless Access</h3>
            <p className="feature-desc">Self-drive friendly, just minutes off the Mumbai-Nashik highway.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Intro;

