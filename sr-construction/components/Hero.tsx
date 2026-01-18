import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative w-full min-h-screen bg-white flex flex-col items-center justify-start pt-32 md:pt-40 overflow-hidden">
      
      {/* Text Content */}
      <div className="relative z-20 text-center px-4 max-w-7xl mx-auto mb-16 md:mb-20 w-full">
        <div className="overflow-hidden mb-2">
           <motion.h1 
             initial={{ y: "100%" }}
             animate={{ y: 0 }}
             transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
             className="text-[11vw] md:text-[9vw] leading-[0.9] font-bold tracking-tighter text-sr-black"
           >
             Excellent in
           </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
           <motion.h1 
             initial={{ y: "100%" }}
             animate={{ y: 0 }}
             transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
             className="text-[11vw] md:text-[9vw] leading-[0.9] font-bold tracking-tighter text-gray-300"
           >
             Every Structure.
           </motion.h1>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          className="flex flex-col items-center gap-8"
        >
          <p className="text-lg md:text-xl text-gray-500 font-medium max-w-2xl mx-auto">
            SR Construction is a Bokaro-based firm delivering residential and commercial spaces with engineering precision and transparent processes.
          </p>
          <a href="#projects">
            <Button className="!bg-sr-green !px-8 !py-4 !text-base hover:!bg-green-800">View Our Work</Button>
          </a>
        </motion.div>
      </div>

      {/* Hero Image with Parallax */}
      <motion.div 
        style={{ y }}
        className="w-full px-4 md:px-6 h-[50vh] md:h-[70vh] relative z-10"
      >
         <motion.div 
            initial={{ scale: 1.1, borderRadius: "1rem" }}
            animate={{ scale: 1, borderRadius: "2rem" }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full overflow-hidden shadow-2xl relative"
         >
           {/* Construction / Architectural Image */}
           <img 
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=2574" 
              alt="SR Construction Project" 
              className="w-full h-full object-cover grayscale-[20%]"
           />
           {/* Overlay */}
           <div className="absolute inset-0 bg-black/10" />
         </motion.div>
      </motion.div>
      
      {/* Scroll Indicator */}
       <motion.div 
        style={{ opacity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 hidden md:block"
      >
        <div className="flex flex-col items-center gap-2 text-sr-black">
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-sr-green" />
        </div>
      </motion.div>

    </section>
  );
};