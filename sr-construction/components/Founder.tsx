import React from 'react';
import { motion } from 'framer-motion';

export const Founder: React.FC = () => {
  return (
    <section className="py-32 bg-white px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="w-full md:w-5/12 order-2 md:order-1"
          >
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
                alt="Riya Verma, Founder" 
                className="w-full h-full object-cover grayscale-[30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 text-white">
                <p className="font-semibold text-lg">Riya Verma</p>
                <p className="text-sm opacity-80">Founder & Civil Engineer</p>
              </div>
            </div>
          </motion.div>

          <div className="w-full md:w-7/12 order-1 md:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h4 className="text-sm font-bold uppercase tracking-widest text-sr-green mb-4">Leadership</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-sr-black mb-8 tracking-tight">
                Engineering trust, <br/>
                <span className="text-gray-400">one brick at a time.</span>
              </h2>
              
              <div className="space-y-6 text-lg md:text-xl text-gray-600 font-medium leading-relaxed">
                <p>
                  "We don’t just build structures, we build trust."
                </p>
                <p>
                  I founded SR Construction to bring a higher standard of engineering and transparency to Bokaro’s construction landscape. 
                  My background as a Civil Engineer ensures that every project is not just aesthetically pleasing, but structurally sound and built to last generations.
                </p>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col gap-2">
                <h3 className="text-xl font-bold text-sr-black">Riya Verma</h3>
                <p className="text-sm font-medium text-gray-500">Founder & Civil Engineer | Architectural Designer</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};