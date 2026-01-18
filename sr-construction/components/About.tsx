import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './Button';
import { ShieldCheck, Ruler, Users, Clock } from 'lucide-react';

export const About: React.FC = () => {
  const processSteps = [
    { num: "01", title: "Consult & Plan", desc: "We analyze your site and requirements to create a structurally sound blueprint." },
    { num: "02", title: "Design", desc: "Modern architectural and interior designs that maximize space and light." },
    { num: "03", title: "Build", desc: "Execution with premium materials under strict engineering supervision." },
    { num: "04", title: "Handover", desc: "On-time delivery with all quality checks completed." },
  ];

  const features = [
    { icon: ShieldCheck, title: "Structural Integrity", desc: "No compromise on safety." },
    { icon: Ruler, title: "Precision Design", desc: "Every inch optimized." },
    { icon: Users, title: "Client Focus", desc: "Transparent communication." },
    { icon: Clock, title: "Timely Delivery", desc: "We respect your time." },
  ];

  return (
    <div className="pt-24 pb-0 bg-white min-h-screen">
      
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-32 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-6xl font-bold tracking-tighter text-sr-black mb-8"
        >
          Building Bokaro's Future.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed max-w-3xl mx-auto"
        >
          SR Construction is founded on the principles of engineering excellence and trust. We bridge the gap between architectural vision and solid construction.
        </motion.p>
      </section>

      {/* Founder Section */}
      <section className="bg-sr-gray py-24 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full md:w-1/2 aspect-[3/4] md:aspect-square rounded-2xl overflow-hidden shadow-xl"
          >
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000" 
              alt="Riya Verma" 
              className="w-full h-full object-cover grayscale-[20%]"
            />
          </motion.div>
          <div className="w-full md:w-1/2 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-3xl font-bold text-sr-black mb-1">Riya Verma</h3>
              <p className="text-sm font-bold text-sr-green uppercase tracking-widest mb-6">Founder & Civil Engineer</p>
              <blockquote className="text-xl md:text-2xl text-gray-700 font-medium leading-relaxed italic border-l-4 border-sr-green pl-6 my-8 md:ml-0">
                "Quality construction isn't just about materials; it's about the honesty in execution. My goal is to give every client a space that stands the test of time."
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
             <h2 className="text-4xl font-bold tracking-tight text-sr-black">Our Construction Process.</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col border-t-2 border-gray-100 pt-8 hover:border-sr-green transition-colors duration-300"
              >
                <span className="text-sm font-bold text-gray-300 mb-4">{step.num}</span>
                <h3 className="text-2xl font-bold text-sr-black mb-3">{step.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 px-6 bg-sr-black text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why SR Construction?</h2>
            <p className="text-gray-400">We bring professional engineering to every project.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="text-center p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                 <div className="w-12 h-12 mx-auto bg-sr-green rounded-full flex items-center justify-center mb-4 text-white">
                   <feature.icon className="w-6 h-6" />
                 </div>
                 <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                 <p className="text-gray-400 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white border-t border-gray-200 text-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-sr-black">
            Ready to start your project?
          </h2>
          <div className="flex justify-center">
            <Button className="!px-8 !py-4 !text-lg !bg-sr-green hover:!bg-green-800">Get a Free Quote</Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};