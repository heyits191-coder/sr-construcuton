import React from 'react';
import { motion } from 'framer-motion';
import { Home, Building2, Ruler, HardHat, PenTool, Key } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: "Residential Construction",
    description: "Building dream homes with superior materials and structural integrity."
  },
  {
    icon: Building2,
    title: "Commercial Projects",
    description: "Office spaces and retail complexes designed for business efficiency."
  },
  {
    icon: PenTool,
    title: "Interior Design",
    description: "Modern, functional interiors that elevate your living standards."
  },
  {
    icon: Ruler,
    title: "Planning & Design",
    description: "Architectural layouts and 3D modeling tailored to your plot."
  },
  {
    icon: HardHat,
    title: "Site Supervision",
    description: "Expert engineering oversight to ensure quality at every stage."
  },
  {
    icon: Key,
    title: "Turnkey Projects",
    description: "Complete end-to-end execution from groundbreaking to handover."
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-sr-gray px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-sr-black mb-4">Our Expertise</h2>
          <p className="text-gray-500">Comprehensive construction solutions under one roof.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-start text-left p-8 bg-white rounded-2xl shadow-sm border border-transparent hover:border-sr-green/20 hover:shadow-xl transition-all duration-500"
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-6 text-sr-green">
                <service.icon strokeWidth={1.5} className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-sr-black mb-3">{service.title}</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};