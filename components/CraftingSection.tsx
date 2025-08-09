
import React from 'react';
import { SERVICES } from '../constants';
import type { Service } from '../types';

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-2xl flex items-center gap-6 hover:bg-white/10 transition-colors duration-300">
    <div className="bg-[#D4FF00] text-black p-3 rounded-full">
      <service.icon className="w-8 h-8"/>
    </div>
    <div>
      <h3 className="font-bold text-xl">{service.title}</h3>
      <p className="text-gray-400 text-sm mt-1">{service.description}</p>
    </div>
  </div>
);

const CraftingSection: React.FC = () => {
  const bgStyle = {
    backgroundImage: `url("data:image/svg+xml,%3csvg width='100%25' height='100%25' xmlns='http://www.w3.org/2000/svg'%3e%3crect width='100%25' height='100%25' fill='none' stroke='%233F3F4633' stroke-width='1' stroke-dasharray='6%2c 14' stroke-dashoffset='0' stroke-linecap='square'/%3e%3c/svg%3e")`,
  };

  return (
    <section className="py-24" style={bgStyle}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="max-w-lg">
          <p className="text-[#D4FF00] font-semibold">Our Services</p>
          <h2 className="text-5xl lg:text-6xl font-bold mt-4 leading-tight tracking-tighter">What We Do</h2>
          <p className="mt-6 text-gray-400">
            We provide a wide range of electrical and mechanical engineering services, from custom panel manufacturing to large-scale renewable energy projects.
          </p>
          <a href="./services.html" className="mt-8 inline-block px-8 py-4 bg-white rounded-full text-black font-semibold hover:bg-gray-200 transition-all">
            View All Services
          </a>
        </div>
        <div className="space-y-6">
          {SERVICES.slice(0, 4).map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CraftingSection;