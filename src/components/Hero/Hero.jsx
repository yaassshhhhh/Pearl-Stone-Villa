import React, { useEffect } from 'react';
import gsap from 'gsap';
import './Hero.css';
import heroBg from '../../assets/hero-bg.png';

const Hero = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Utility: Manual split text by word
      const splitTextByWord = (element) => {
        if(!element) return;
        const text = element.innerText;
        element.innerHTML = '';
        text.split(' ').forEach(word => {
          if(word.trim() === '') return;
          const wrapper = document.createElement('div');
          wrapper.className = 'split-word';
          const span = document.createElement('span');
          span.innerText = word + '\u00A0';
          wrapper.appendChild(span);
          element.appendChild(wrapper);
        });
      };

      // Particles.js initialization
      if (window.innerWidth > 768 && window.particlesJS) {
        window.particlesJS('particles-js', {
          "particles": {
            "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": ["#C9A96E", "#FFFFFF"] },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.3, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
            "size": { "value": 2, "random": true, "anim": { "enable": false } },
            "line_linked": { "enable": true, "distance": 150, "color": "#C9A96E", "opacity": 0.2, "width": 1 },
            "move": { "enable": true, "speed": 0.5, "direction": "top", "random": true, "straight": false, "out_mode": "out", "bounce": false }
          },
          "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "repulse" }, "onclick": { "enable": false }, "resize": true },
            "modes": { "repulse": { "distance": 100, "duration": 0.4 } }
          },
          "retina_detect": true
        });
      }

      // Headline Split & Animate
      const heroHeadline = document.getElementById('hero-headline');
      if (heroHeadline && !heroHeadline.classList.contains('split-done')) {
          splitTextByWord(heroHeadline);
          heroHeadline.classList.add('split-done');
      }
      
      gsap.to('#hero-headline .split-word span', { y: '0%', opacity: 1, stagger: 0.15, duration: 1.2, ease: 'expo.out', delay: 0.5 });
      
      // Sub & CTA
      gsap.fromTo('#hero-subheadline', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, delay: 1.0, ease: 'power3.out' }
      );
      
      gsap.fromTo('#hero-cta a', 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, delay: 1.2, ease: 'power3.out' }
      );
      
    });

    return () => ctx.revert();
  }, []);

  return (
    <header className="hero" id="home" style={{ backgroundImage: `url(${heroBg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
      <div id="particles-js"></div>
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <span className="hero-label">Lonavala · Pawna Lake · Maharashtra</span>
        <h1 className="hero-headline" id="hero-headline">Stay Above The Lake</h1>
        <p className="hero-subheadline" id="hero-subheadline">A private sanctuary where Pawna Lake becomes your backyard.</p>
        <div className="hero-btn-group" id="hero-cta">
          <a href="#book" className="hero-btn hero-btn-primary">
            Reserve Your Stay
            <svg className="hero-btn-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
          <a href="#gallery" className="hero-btn hero-btn-secondary">
            Explore Your Villa
          </a>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line"></div>
      </div>
      

    </header>
  );
};

export default Hero;
