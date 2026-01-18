import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

const projects: Project[] = [
  { id: 1, title: 'Krishna Residency', category: 'Residential Construction', image: 'https://images.unsplash.com/photo-1600596542815-6ad4c7213aa5?auto=format&fit=crop&q=80&w=1600', size: 'large' },
  { id: 2, title: 'Sector 4 Renovation', category: 'Interior Design', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=800', size: 'medium' },
  { id: 3, title: 'City Center Plaza', category: 'Commercial', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800', size: 'small' },
  { id: 4, title: 'Modern Duplex', category: 'Turnkey Project', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200', size: 'medium' },
  { id: 5, title: 'Cooperative Colony', category: 'Structural Work', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1600', size: 'large' },
];

export const GridSection: React.FC = () => {
  return (
    <section id="projects" className="bg-white py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24 text-center md:text-left flex flex-col md:flex-row justify-between items-end gap-6"
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-sr-black mb-4">Our Projects.</h2>
            <p className="text-gray-500 font-medium">Delivering excellence across Bokaro and beyond.</p>
          </div>
          <a href="#" className="text-sr-green hover:text-green-800 font-bold text-lg hidden md:block">View all projects &rarr;</a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px] md:auto-rows-[500px]">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl bg-gray-100 shadow-sm hover:shadow-2xl transition-all duration-700 ease-out cursor-pointer ${
                project.size === 'large' ? 'md:col-span-2' : ''
              }`}
            >
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 z-10" />
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-[1s] ease-out group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 p-8 w-full z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                 <p className="text-xs font-bold uppercase tracking-widest text-sr-green bg-white/90 inline-block px-2 py-1 rounded-sm mb-2">{project.category}</p>
                 <h3 className={`font-bold text-white drop-shadow-lg ${project.size === 'large' ? 'text-4xl' : 'text-3xl'}`}>
                   {project.title}
                 </h3>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <a href="#" className="text-sr-green hover:text-green-800 font-bold text-lg">View all projects &rarr;</a>
        </div>
      </div>
    </section>
  );
};