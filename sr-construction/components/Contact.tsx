import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Loader2, Check } from 'lucide-react';
import { Button } from './Button';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate network request
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <div className="pt-24 pb-0 bg-white min-h-screen">
      
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-sr-black mb-6"
        >
          Let's Build Together.
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-xl md:text-2xl text-gray-500 font-medium leading-relaxed"
        >
          Reach out for a free site visit or consultation.
        </motion.p>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Form Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full lg:w-2/3"
          >
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-sr-gray rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center min-h-[400px]"
              >
                <div className="w-16 h-16 bg-green-100 text-sr-green rounded-full flex items-center justify-center mb-6">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-sr-black mb-2">Message Sent</h3>
                <p className="text-gray-500 text-lg">Thank you for reaching out. We will call you shortly.</p>
                <Button 
                  variant="secondary" 
                  className="mt-8" 
                  onClick={() => setFormState('idle')}
                >
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold text-sr-black ml-1">Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-sr-green/20 focus:border-sr-green transition-all placeholder:text-gray-400"
                      placeholder="Your Name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-bold text-sr-black ml-1">Phone</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-sr-green/20 focus:border-sr-green transition-all placeholder:text-gray-400"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="type" className="text-sm font-bold text-sr-black ml-1">Service Required</label>
                    <div className="relative">
                      <select 
                        id="type" 
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-sr-green/20 focus:border-sr-green transition-all appearance-none cursor-pointer"
                      >
                        <option>New Residential Construction</option>
                        <option>Commercial Construction</option>
                        <option>Interior Design</option>
                        <option>Renovation</option>
                        <option>Structural Consultation</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </div>
                    </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold text-sr-black ml-1">Message</label>
                  <textarea 
                    id="message" 
                    rows={6}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-sr-green/20 focus:border-sr-green transition-all placeholder:text-gray-400 resize-none"
                    placeholder="Tell us about your plot size, location, or design requirements..."
                  />
                </div>

                <div className="pt-4">
                  <Button 
                    type="submit" 
                    className="!w-full md:!w-auto !px-10 !py-4 !text-lg !bg-sr-black !text-white hover:!bg-sr-green"
                    disabled={formState === 'submitting'}
                  >
                    {formState === 'submitting' ? (
                      <span className="flex items-center">
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Sending...
                      </span>
                    ) : 'Request Call Back'}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full lg:w-1/3 space-y-12"
          >
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-sr-green mb-6">Contact Details</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sr-green/10 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-sr-green" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <a href="mailto:info@srconstruction.com" className="text-lg font-bold text-sr-black hover:text-sr-green transition-colors">info@srconstruction.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sr-green/10 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-sr-green" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <a href="tel:+910000000000" className="text-lg font-bold text-sr-black hover:text-sr-green transition-colors">+91 XXXXX XXXXX</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-sr-green/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-sr-green" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Office</p>
                    <p className="text-lg font-bold text-sr-black">Bokaro Steel City,<br/>Jharkhand, India</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-square md:aspect-[4/3] lg:aspect-square relative grayscale-[50%] hover:grayscale-0 transition-all duration-700 border border-gray-200">
               {/* Static Map Image Placeholder */}
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
                 alt="Map Location" 
                 className="w-full h-full object-cover" 
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center animate-bounce">
                    <MapPin className="w-6 h-6 text-sr-green fill-sr-green" />
                 </div>
               </div>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  );
};