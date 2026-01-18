import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { Button } from './Button';
import { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
  onBack: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-white min-h-screen pt-24 pb-0">
      
      {/* Navigation */}
      <div className="max-w-[1600px] mx-auto px-6 mb-8">
        <button 
          onClick={onBack}
          className="flex items-center text-sm font-medium text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Portfolio
        </button>
      </div>

      {/* Hero Image */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full px-4 md:px-6 h-[70vh] md:h-[85vh]"
      >
        <div className="w-full h-full rounded-2xl md:rounded-3xl overflow-hidden shadow-sm relative">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 bg-gradient-to-t from-black/60 to-transparent">
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl md:text-6xl font-semibold text-white tracking-tight mb-2"
            >
              {project.title}
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-white/90 text-lg md:text-xl font-light"
            >
              {project.location} — {project.category}
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Story Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 md:gap-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-2/3"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-6">The Concept</h3>
            <p className="text-2xl md:text-3xl font-medium text-apple-dark leading-tight">
              {project.concept || "A study in reduction. We aimed to create a space that feels both expansive and intimate, using light as the primary material."}
            </p>
          </motion.div>
          
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="w-full md:w-1/3"
          >
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-6">Material Palette</h3>
            <ul className="space-y-4">
              {(project.materials || ["Travertine Stone", "White Oak", "Brushed Brass", "Raw Linen"]).map((material, i) => (
                <li key={i} className="text-lg text-gray-800 font-light border-b border-gray-100 pb-2">
                  {material}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Outcome Statement */}
      <section className="bg-apple-gray py-32 px-6 text-center">
        <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="max-w-3xl mx-auto"
        >
          <p className="text-3xl md:text-4xl italic font-serif text-apple-dark leading-relaxed">
            "{project.outcome || "The result is a home that breathes. Every corner invites pause, reflection, and a sense of deep calm."}"
          </p>
        </motion.div>
      </section>

      {/* Gallery Grid */}
      <section className="py-32 px-6 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(project.gallery || [project.image, project.image]).map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`rounded-2xl overflow-hidden ${index === 0 ? 'md:col-span-2 aspect-[21/9]' : 'aspect-[4/5]'}`}
            >
              <img src={img} alt="Detail" className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000 ease-out" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 bg-white text-center border-t border-gray-100">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="space-y-8"
        >
          <h2 className="text-4xl font-semibold tracking-tight text-apple-dark">Want a space like this?</h2>
          <Button>Book Consultation</Button>
        </motion.div>
      </section>
    </div>
  );
};
