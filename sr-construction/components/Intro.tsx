import React from 'react';
import { motion } from 'framer-motion';

export const Intro: React.FC = () => {
  return (
    <section className="py-32 bg-white flex justify-center items-center px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl text-center"
      >
        <p className="text-3xl md:text-5xl font-semibold text-sr-black leading-tight tracking-tight mb-8">
          Precision Engineering meets <span className="text-sr-green">Practical Design.</span>
        </p>
        <p className="text-xl md:text-2xl text-gray-500 font-normal max-w-3xl mx-auto leading-relaxed">
          From robust foundations to refined interiors, we handle every aspect of construction with honesty, transparency, and expert supervision.
        </p>
      </motion.div>
    </section>
  );
};