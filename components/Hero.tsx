
import React from 'react';
import { HERO_IMAGES } from '../constants';
import { ArrowRightIcon } from './icons';

const Hero: React.FC = () => {
  const bgStyle = {
    background: 'radial-gradient(circle at 50% 0%, rgba(212, 255, 0, 0.05), transparent 40%)',
  };

  return (
    <section className="py-16 sm:py-24 relative" style={bgStyle}>
      <div className="text-left relative max-w-4xl">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-tight mt-16">
          Cancal Engineering: Saving Cost with Green Energy
        </h1>
        <p className="mt-6 text-gray-400 max-w-xl">
          Your trusted partner in Electrical, Mechanical, and Contracting services, delivering world-class engineering solutions.
        </p>
      </div>
      <div className="mt-12 flex flex-col md:flex-row gap-8 items-start">
        <div className="flex-1 space-y-6">
          <div className="flex flex-wrap gap-4">
            <a href="./services.html" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-semibold hover:bg-white/20 hover:border-white/30 transition-all duration-300">
              Explore Our Services
            </a>
            <a href="#contact" className="px-8 py-4 bg-white rounded-full text-black font-semibold hover:bg-gray-200 transition-all">
              Get a Quote
            </a>
          </div>
        </div>
      </div>
       <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="h-[500px] w-full">
            <img src={HERO_IMAGES.img1} alt="Electrical control panel" className="w-full h-full object-cover rounded-2xl"/>
          </div>
          <div className="h-[500px] w-full lg:mt-16">
            <img src={HERO_IMAGES.img2} alt="Solar panel installation" className="w-full h-full object-cover rounded-2xl"/>
          </div>
        </div>
    </section>
  );
};

export default Hero;