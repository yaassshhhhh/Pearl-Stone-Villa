import React, { useState, useEffect, useRef } from 'react';
import { Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Preloader from './components/Preloader/Preloader';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Marquee from './components/Marquee/Marquee';

import Intro from './components/Intro/Intro';
import Gallery from './components/Gallery/Gallery';
import Attractions from './components/Attractions/Attractions';
import Testimonials from './components/Testimonials/Testimonials';
import FindUs from './components/FindUs/FindUs';
import BookingCTA from './components/BookingCTA/BookingCTA';
import FAQ from './components/FAQ/FAQ';
import Reels from './components/Reels/Reels';
import Footer from './components/Footer/Footer';
import Amenities from './components/Amenities/Amenities';
import WalkingCharacter from './components/WalkingCharacter/WalkingCharacter';

gsap.registerPlugin(ScrollTrigger);

const MainPage = ({ isLoading, handlePreloaderComplete }) => {
  const mainRef = useRef(null);

  useEffect(() => {
    if (isLoading) return;
  }, [isLoading]);

  return (
    <div ref={mainRef}>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <Hero />
      <Marquee />

      <Intro />
      <Reels />
      <Gallery />
      <Attractions />
      <Testimonials />
      <FindUs />
      
      <BookingCTA />
      <FAQ />
      <Footer />
    </div>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <>
      <WalkingCharacter />
      <Navbar />
      <div className="content-wrapper">
        <Routes>
          <Route path="/" element={<MainPage isLoading={isLoading} handlePreloaderComplete={handlePreloaderComplete} />} />
          <Route path="/amenities" element={<><Amenities /><Footer /></>} />
        </Routes>
      </div>
    </>
  );
}

export default App;
