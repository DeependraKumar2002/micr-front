import React from 'react';
import HeroCarousel from './Carousel';
import Services from './Service-2';
// import PartnersSection from './Partners';
import Charity from './charitypartner';
import Cardspage from './Cardspage';

const Home = () => {
  return (
    <>
      {/* Always show Hero Carousel normally */}
      <HeroCarousel />

      {/* Rest of the content */}
      <div>
        <Services />
        <Cardspage />
        <Charity />
      </div>
    </>
  );
};

export default Home;
