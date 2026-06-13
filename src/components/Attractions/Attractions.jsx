import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Attractions.css';

gsap.registerPlugin(ScrollTrigger);

const attractionsData = [
  { id: '01', name: 'Pandav Leni', desc: 'Ancient 3rd-century BC rock-cut Buddhist caves', time: '~8 KM', image: '/AROUND /hd_pandav_leni_1781334250731.png' },
  { id: '02', name: 'Sula Vineyards', desc: 'India\'s most famous winery with tours and tasting', time: '~12 KM', image: '/AROUND /hd_sula_vineyards_1781334263227.png' },
  { id: '03', name: 'Someshwar Waterfall', desc: 'Picturesque monsoon waterfall on Godavari river', time: '~14 KM', image: '/AROUND /hd_someshwar_waterfall_1781334276412.png' },
  { id: '04', name: 'Trimbakeshwar', desc: 'Sacred Hindu temple and one of the 12 Jyotirlingas', time: '~16 KM', image: '/AROUND /hd_trimbakeshwar_1781334290300.png' },
  { id: '05', name: 'Anjaneri Hill', desc: 'Birthplace of Lord Hanuman and a scenic trek', time: '~17 KM', image: '/AROUND /hd_anjaneri_hill_1781334303295.png' },
  { id: '06', name: 'Ramkund Panchavati', desc: 'Holy bathing ghat on the banks of Godavari', time: '~17 KM', image: '/AROUND /hd_ramkund_1781334315586.png' },
  { id: '07', name: 'Shri Kalaram Temple', desc: 'Historic temple dedicated to Lord Rama', time: '~18 KM', image: '/AROUND /hd_kalaram_temple_1781334329691.png' },
  { id: '08', name: 'Dugarwadi Waterfall', desc: 'Hidden natural waterfall surrounded by lush greenery', time: '~20 KM', image: '/AROUND /hd_dugarwadi_1781334343404.png' },
];

const Attractions = () => {
  const sectionRef = useRef(null);
  const [hoveredImage, setHoveredImage] = useState(attractionsData[0].image);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Header Animation
      gsap.from('.attractions-header > *', {
        y: 40, duration: 1, stagger: 0.2, ease: 'power3.out',
        scrollTrigger: { trigger: '.attractions-header', start: 'top 95%' }
      });

      // List Items Slide In
      gsap.from('.attraction-item', {
        x: -30, duration: 0.8, stagger: 0.15, ease: 'power2.out',
        scrollTrigger: { trigger: '.attractions-list', start: 'top 95%' }
      });
      
      // Horizontal Lines Grow Animation
      gsap.from('.attraction-line', {
        scaleX: 0, transformOrigin: 'left center', duration: 1, stagger: 0.15, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.attractions-list', start: 'top 95%' }
      });

      // Image reveal animation
      gsap.from('.attraction-image-container', {
        opacity: 0, scale: 0.9, duration: 1.5, ease: 'power3.out',
        scrollTrigger: { trigger: '.attractions-list', start: 'top 70%' }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="attractions-section" id="attractions" ref={sectionRef}>
      <div className="attractions-container">
        <div className="attractions-header" style={{ textAlign: 'center' }}>
          <span className="section-label">AROUND THE VILLA</span>
          <h2 className="section-headline">Everything Nashik is known for, minutes away.</h2>
        </div>

        <div className="attractions-content">
          <div className="attractions-list">
          {/* Top Line */}
          <div className="attraction-line top-line"></div>
          
          {attractionsData.map((item) => (
            <React.Fragment key={item.id}>
              <div 
                className="attraction-item"
                onMouseEnter={() => setHoveredImage(item.image)}
              >
                <div className="attr-id">{item.id}</div>
                <div className="attr-name">{item.name}</div>
                <div className="attr-desc">{item.desc}</div>
                <div className="attr-time">{item.time}</div>
              </div>
              <div className="attraction-line"></div>
            </React.Fragment>
          ))}
        </div>
        <div className="attraction-image-wrapper">
          <div className="attraction-image-container">
            <img key={hoveredImage} src={hoveredImage} alt="Attraction" className="attraction-image" />
          </div>
        </div>
      </div>
    </div>
  </section>
  );
};

export default Attractions;
