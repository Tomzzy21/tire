
import React from 'react';
import { VISION_IMAGE_URL } from '../constants';

const VisionSection: React.FC = () => {
  return (
    <section className="py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="h-[600px]">
            <img src={VISION_IMAGE_URL} alt="Engineers collaborating on a project" className="w-full h-full object-cover rounded-2xl" />
        </div>
        <div className="max-w-lg">
          <p className="text-[#D4FF00] font-semibold">About Us</p>
          <h2 className="text-5xl lg:text-6xl font-bold mt-4 leading-tight tracking-tighter">Who We Are</h2>
          <p className="mt-6 text-gray-400">
            Cancal Engineering is a specialized engineering firm focused on Electrical and Mechanical services. Our experienced team of engineers and technicians excels in the design, installation, and maintenance of the solutions we provide, with a primary goal of saving costs through reliable energy.
          </p>
          <div className="mt-6 space-y-4 text-gray-300">
            <p><strong className="text-white">Our Vision:</strong> To build a world-class service offering in the electrical engineering sector that will evolve and introduce new technology in the industry.</p>
            <p><strong className="text-white">Our Mission:</strong> To provide engineering services and expertise that enhance customer's plants and facilities at optimum performance and cost of ownership while remaining friendly to the environment.</p>
            <p><strong className="text-white">Our Commitment:</strong> We will complete your project to your satisfaction in a professional and timely manner.</p>
          </div>
          <a href="./services.html" className="mt-8 inline-block px-8 py-4 bg-[#D4FF00] rounded-full text-black font-semibold hover:bg-opacity-90 transition-all">
            Our Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;