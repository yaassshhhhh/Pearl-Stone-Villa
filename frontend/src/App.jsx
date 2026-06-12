import React, { useState } from 'react';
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

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <Navbar />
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
    </>
  );
}

export default App;
