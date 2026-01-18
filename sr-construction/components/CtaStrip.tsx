import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';

export const CtaStrip: React.FC = () => {
  return (
    <section className="py-32 bg-white border-t border-gray-100 text-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl mx-auto space-y-10"
      >
        <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-apple-dark">
          Let’s create something timeless together.
        </h2>
        <div className="flex justify-center">
          <Button className="!px-10 !py-5 !text-lg">Start Your Project</Button>
        </div>
      </motion.div>
    </section>
  );
};
