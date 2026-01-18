import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { MessageSquare, PenTool, Palette, Hammer, Sparkles, Check } from 'lucide-react';

const services = [
  {
    title: "Residential Interiors",
    description: "Calm, elegant homes designed around your lifestyle.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Commercial Interiors",
    description: "Workspaces that feel premium, functional and inspiring.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Bespoke Furniture",
    description: "Custom-made pieces crafted for your space, perfectly.",
    image: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Turnkey Projects",
    description: "From concept to completion, handled seamlessly.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1000",
  }
];

const processSteps = [
  { icon: MessageSquare, title: "Consultation" },
  { icon: PenTool, title: "Concept Design" },
  { icon: Palette, title: "Material Selection" },
  { icon: Hammer, title: "Execution" },
  { icon: Sparkles, title: "Final Styling" },
];

export const ServicesPage: React.FC = () => {
  return (
    <div className="pt-24 pb-0 bg-white min-h-screen">
      
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-semibold tracking-tighter text-apple-dark mb-6"
        >
          Our Services
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-500 font-light leading-relaxed"
        >
          Designed for those who value detail, calm, and timeless beauty.
        </motion.p>
      </section>

      {/* Services Grid */}
      <section className="bg-apple-gray py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 cursor-default"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-10">
                <h3 className="text-2xl font-semibold text-apple-dark mb-3">{service.title}</h3>
                <p className="text-gray-500 font-light text-lg">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center mb-20">
           <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-apple-dark mb-6">How we work.</h2>
           <p className="text-gray-500 text-lg">A refined process for exceptional results.</p>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12 md:gap-4">
          {processSteps.map((step, index) => (
            <React.Fragment key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="flex flex-col items-center gap-4 text-center w-40"
              >
                <div className="w-16 h-16 rounded-full bg-apple-gray flex items-center justify-center text-apple-dark">
                  <step.icon strokeWidth={1.5} className="w-7 h-7" />
                </div>
                <p className="font-medium text-apple-dark">{step.title}</p>
              </motion.div>
              {index < processSteps.length - 1 && (
                <div className="hidden md:block h-px w-24 bg-gray-200" />
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Why Our Process Works */}
      <section className="py-24 px-6 bg-apple-gray">
        <div className="max-w-4xl mx-auto text-center">
           <div className="flex flex-col md:flex-row justify-center gap-12 md:gap-24">
             {[
               "Clarity from day one",
               "No stress execution",
               "Timeless results"
             ].map((text, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 10 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: i * 0.2 }}
                 className="flex flex-col items-center gap-4"
               >
                 <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                   <Check className="w-4 h-4" />
                 </div>
                 <span className="text-xl font-medium text-apple-dark">{text}</span>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-apple-dark">
            Start your design journey.
          </h2>
          <div className="flex justify-center">
            <Button className="!px-8 !py-4 !text-lg">Book a Consultation</Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};
