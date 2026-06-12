import React, { useState, useEffect, useRef } from 'react';
import './Reels.css';

const reelsData = [
  '/reels/reel1.mp4',
  '/reels/reel2.mp4',
  '/reels/reel3.mp4',
  '/reels/reel4.mp4',
  '/reels/reel5.mp4',
  '/reels/reel6.mp4',
];

const ReelCard = ({ src, isInView, onExpand }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
    }
  }, [volume]);

  const shouldPlaySound = isInView && isHovered;

  return (
    <div 
      className="reel-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onExpand(src)}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted={!shouldPlaySound}
        playsInline
        className="reel-video"
      />
      
      {isHovered && (
        <div className="reel-card-controls" onClick={(e) => e.stopPropagation()}>
          <input 
            type="range" 
            min="0" max="1" step="0.01" 
            value={volume} 
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="volume-slider-small"
          />
        </div>
      )}

      {!shouldPlaySound && (
        <div className="sound-indicator">🔇</div>
      )}
    </div>
  );
};

const Reels = () => {
  const [isInView, setIsInView] = useState(true);
  const [expandedReelSrc, setExpandedReelSrc] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 } // 20% visibility to unmute
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="reels-section" ref={sectionRef}>
      {/* Top Slanted Divider with Gold Accent */}
      <div className="reels-divider-top">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,0 L1200,0 L0,120 Z" className="shape-fill"></path>
              <line x1="0" y1="120" x2="1200" y2="0" className="shape-stroke" />
          </svg>
      </div>

      {/* Bottom Slanted Divider with Gold Accent */}
      <div className="reels-divider-bottom">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M0,120 L1200,120 L1200,0 Z" className="shape-fill"></path>
              <line x1="0" y1="120" x2="1200" y2="0" className="shape-stroke" />
          </svg>
      </div>

      {/* Animated Background Elements */}
      <div className="reels-bg-glow glow-1"></div>
      <div className="reels-bg-glow glow-2"></div>
      <div className="reels-bg-noise"></div>

      <div className="reels-header">
        <span className="section-label">Moments</span>
        <h2 className="section-headline">Experience the Vibe</h2>
        <p className="section-body">Glimpses of your perfect getaway. Click a reel to expand.</p>
      </div>
      
      <div className="reels-container">
        <div className="reels-track">
          {reelsData.map((src, index) => (
            <ReelCard 
              key={`group1-${index}`} 
              src={src} 
              isInView={isInView} 
              onExpand={setExpandedReelSrc}
            />
          ))}
          {/* Duplicate for seamless infinite scroll */}
          {reelsData.map((src, index) => (
            <ReelCard 
              key={`group2-${index}`} 
              src={src} 
              isInView={isInView} 
              onExpand={setExpandedReelSrc}
            />
          ))}
        </div>
      </div>

      {expandedReelSrc && (
        <div className="reel-modal" onClick={() => setExpandedReelSrc(null)}>
          <div className="reel-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setExpandedReelSrc(null)}>✕</button>
            <video 
              src={expandedReelSrc} 
              controls 
              autoPlay 
              className="reel-modal-video" 
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Reels;
