import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from './Button';

export const InquiryForm: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 bg-apple-gray px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-apple-dark mb-6">
            Begin the conversation.
          </h2>
          <p className="text-xl text-gray-500 font-light">
            Share your details. We’ll curate the rest.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm"
        >
          {formState === 'success' ? (
            <div className="min-h-[300px] flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-6">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-semibold text-apple-dark mb-2">Received.</h3>
              <p className="text-gray-500 text-lg mb-8">We will be in touch within 24 hours.</p>
              <Button variant="secondary" onClick={() => setFormState('idle')}>Send another</Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="home-name" className="text-xs font-semibold uppercase tracking-wider text-gray-500 ml-1">Name</label>
                  <input 
                    id="home-name"
                    type="text" 
                    required
                    className="w-full bg-apple-gray/50 border-0 rounded-xl px-5 py-4 text-lg text-apple-dark placeholder:text-gray-400 focus:ring-2 focus:ring-black/5 transition-all"
                    placeholder="Your name"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="home-email" className="text-xs font-semibold uppercase tracking-wider text-gray-500 ml-1">Email</label>
                  <input 
                    id="home-email"
                    type="email" 
                    required
                    className="w-full bg-apple-gray/50 border-0 rounded-xl px-5 py-4 text-lg text-apple-dark placeholder:text-gray-400 focus:ring-2 focus:ring-black/5 transition-all"
                    placeholder="email@address.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="home-message" className="text-xs font-semibold uppercase tracking-wider text-gray-500 ml-1">Tell us about your space</label>
                <textarea 
                  id="home-message"
                  rows={4}
                  required
                  className="w-full bg-apple-gray/50 border-0 rounded-xl px-5 py-4 text-lg text-apple-dark placeholder:text-gray-400 focus:ring-2 focus:ring-black/5 transition-all resize-none"
                  placeholder="I'm looking to renovate a..."
                />
              </div>

              <div className="flex justify-end pt-4">
                <Button 
                  type="submit" 
                  className="!w-full md:!w-auto !px-8 !py-4 !text-base"
                  disabled={formState === 'submitting'}
                >
                  {formState === 'submitting' ? (
                     <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>Submit Inquiry <ArrowRight className="w-4 h-4 ml-2" /></>
                  )}
                </Button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
