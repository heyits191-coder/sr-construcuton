import React from 'react';
import { motion } from 'framer-motion';
import { Project } from '../types';

interface PortfolioProps {
  onProjectSelect: (project: Project) => void;
}

// Extended data with more details
const portfolioProjects: Project[] = [
  { 
    id: 1, 
    title: 'The Penthouse', 
    category: 'Residential', 
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600', 
    size: 'large',
    concept: "Urban sanctuary. We utilized floor-to-ceiling glass and soft, neutral textures to create a floating haven above the city noise.",
    materials: ["Italian Marble", "Walnut Wood", "Silk Carpets", "Bronze Accents"],
    outcome: "A space that feels expansive yet fiercely private.",
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  { 
    id: 2, 
    title: 'Aesop Studio', 
    category: 'Commercial', 
    location: 'Berlin, Germany',
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1600', 
    size: 'medium',
    concept: "Tactile retail. Designed to encourage touch and exploration, using rough textures to contrast with smooth product packaging.",
    materials: ["Concrete", "Reclaimed Oak", "Ceramic Tiles"],
    gallery: [
      "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&q=80&w=1600",
       "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  { 
    id: 3, 
    title: 'Azure Villa', 
    category: 'Residential', 
    location: 'Mykonos, Greece',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1600', 
    size: 'small',
    concept: "Cycladic minimalism. Merging indoor and outdoor living with seamless flooring and open-plan architecture.",
    materials: ["White Plaster", "Local Stone", "Olive Wood"],
    gallery: [
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  { 
    id: 4, 
    title: 'Mono Loft', 
    category: 'Residential', 
    location: 'London, UK',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1600', 
    size: 'medium',
    concept: "Monochromatic depth. A study in grey, using light and shadow to define space rather than walls.",
    materials: ["Polished Concrete", "Gunmetal Steel", "Grey Velvet"],
    gallery: [
        "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1502005229766-9397ebb86d9d?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  { 
    id: 5, 
    title: 'Kanso Office', 
    category: 'Commercial', 
    location: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600', 
    size: 'large',
    concept: "Productivity through peace. An office space designed to reduce cognitive load through clean lines and natural light.",
    materials: ["Hinoki Wood", "Glass", "Indoor Greenery"],
    gallery: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&q=80&w=1000"
    ]
  },
];

export const Portfolio: React.FC<PortfolioProps> = ({ onProjectSelect }) => {
  return (
    <div className="pt-24 pb-0 bg-white min-h-screen">
      
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-semibold tracking-tighter text-apple-dark mb-6"
        >
          Selected Works
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-500 font-light"
        >
          A collection of spaces crafted with intention and detail.
        </motion.p>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-32">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.98, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onProjectSelect(project)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 ${
                project.size === 'large' ? 'md:col-span-2 aspect-[21/10]' : 'aspect-square md:aspect-[4/5]'
              }`}
            >
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 z-10" />
              
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              
              <div className="absolute top-0 left-0 p-8 md:p-12 w-full z-20 flex flex-col justify-between h-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-xs font-semibold uppercase tracking-widest text-white/90 drop-shadow-md mb-2">
                    {project.location}
                  </p>
                  <h3 className="text-4xl font-semibold text-white drop-shadow-lg">
                    {project.title}
                  </h3>
                </div>
                
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium border border-white/30">
                    View Project
                  </span>
                </div>
              </div>

              {/* Mobile text always visible bottom gradient */}
              <div className="md:hidden absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/60 to-transparent z-10">
                 <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
              </div>

            </motion.div>
          ))}
        </div>
      </section>
      
    </div>
  );
};
