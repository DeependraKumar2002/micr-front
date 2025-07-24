import React, { useEffect, useRef, useState } from 'react';
import HeroCarousel from './Carousel';
import Services from './Service-2';
import PartnersSection from './Partners';
import Charity from './charitypartner';

const Home = () => {
  const heroRef = useRef(null);
  const [isFixed, setIsFixed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;

      const rect = heroRef.current.getBoundingClientRect();
      // When the bottom of hero crosses the top of the screen
      setIsFixed(rect.bottom <= 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Normal Hero Carousel (scrolls like normal until it leaves screen) */}
      <div ref={heroRef}>
        <HeroCarousel />
      </div>

      {/* Mini fixed version (50px height) appears only after scroll past hero */}
      {isFixed && (
        <div className="fixed top-0 left-0 right-0 h-[80px] z-10 bg-white shadow-md transition-all duration-300 overflow-hidden">
          <HeroCarousel isMini />
        </div>
      )}

      {/* Rest of the content */}
      <div className={isFixed ? 'pt-[60px]' : ''}>
        <Services />
        <PartnersSection />
        <Charity />
      </div>
    </>
  );
};

export default Home;
