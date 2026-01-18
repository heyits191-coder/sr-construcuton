import React from 'react';
import { motion } from 'framer-motion';

export const Philosophy: React.FC = () => {
  const statements = [
    "Transparent Pricing.",
    "Engineering Integrity.",
    "On-Time Delivery."
  ];

  return (
    <section id="philosophy" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16 md:gap-24">
        
        <div className="w-full md:w-1/2">
          <motion.div
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl"
          >
             <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000" alt="Construction Site" className="object-cover w-full h-full grayscale" />
             <div className="absolute inset-0 bg-sr-green/10 mix-blend-multiply" />
          </motion.div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col justify-center space-y-12">
          <div className="mb-4">
             <h3 className="text-sm font-bold uppercase tracking-widest text-sr-green">Our Promise</h3>
          </div>
          {statements.map((text, i) => (
             <motion.h2 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-sr-black leading-tight"
            >
              {text}
            </motion.h2>
          ))}
          <p className="text-gray-500 text-lg leading-relaxed pt-4">
            We believe in educating our clients about the process. No hidden costs, 
            no shortcuts—just honest construction built on engineering principles.
          </p>
        </div>
      </div>
    </section>
  );
};