import React from 'react';
import Hero from '../components/Hero';
import WhyChooseUs from '../components/WhyChooseUs';
import Stats from '../components/Stats';
import Services from '../components/Services';
import Partners from '../components/Partners';
import Testimonials from '../components/Testimonials';
import CallToAction from '../components/CallToAction';

const Home = () => {
  return (
    <div>
      <Hero />
      <WhyChooseUs />
      <Stats />
      <Services />
      <Partners />
      <Testimonials />
      <CallToAction />
    </div>
  );
};

export default Home;