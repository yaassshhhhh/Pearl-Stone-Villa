import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Attractions.css';

gsap.registerPlugin(ScrollTrigger);

const attractionsData = [
  { id: '01', name: 'Tiger Point', desc: 'Cliff-edge sunrise viewpoint over the valley', time: '12 KM • ~25 MIN' },
  { id: '02', name: 'Bhushi Dam', desc: 'Monsoon step-waterfall, busiest in the rains', time: '8 KM • ~15 MIN' },
  { id: '03', name: 'Lonavala Lake', desc: 'Calm lakeside walks and photo stops', time: '6 KM • ~12 MIN' },
  { id: '04', name: 'Wet \'n\' Joy Water Park', desc: 'Day-out water rides for families', time: '15 KM • ~30 MIN' },
  { id: '05', name: 'Karla Caves', desc: '2,000-year-old rock-cut Buddhist caves', time: '18 KM • ~35 MIN' },
  { id: '06', name: 'Lohagad Fort', desc: 'Trek to a hilltop Maratha fort', time: '22 KM • ~45 MIN' },
];

const Attractions = () => {
  const sectionRef = useRef(null);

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

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="attractions-section" id="attractions" ref={sectionRef}>
      <div className="attractions-container">
        <div className="attractions-header">
          <span className="section-label">AROUND THE VILLA</span>
          <h2 className="section-headline">Everything Lonavala is <br/> known for, minutes <br/> away.</h2>
          <p className="section-body">Ranked by how close they are to your door.</p>
        </div>

        <div className="attractions-list">
          {/* Top Line */}
          <div className="attraction-line top-line"></div>
          
          {attractionsData.map((item) => (
            <React.Fragment key={item.id}>
              <div className="attraction-item">
                <div className="attr-id">{item.id}</div>
                <div className="attr-name">{item.name}</div>
                <div className="attr-desc">{item.desc}</div>
                <div className="attr-time">{item.time}</div>
              </div>
              <div className="attraction-line"></div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Attractions;
