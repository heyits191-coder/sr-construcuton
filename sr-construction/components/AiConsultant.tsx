import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, Wand2 } from 'lucide-react';
import { Button } from './Button';
import { getDesignConsultation } from '../services/geminiService';
import { ConsultationResponse } from '../types';

export const AiConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ConsultationResponse | null>(null);

  const handleConsultation = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await getDesignConsultation(input);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="consultation" className="py-32 bg-black text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_50%_50%,#333_10%,#000_70%)]" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-xs font-medium text-gray-300 mb-6">
            <Sparkles className="w-3 h-3 text-yellow-400" />
            <span>Powered by Gemini Intelligence</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight mb-6">
            Instant Design Vision.
          </h2>
          <p className="text-xl text-gray-400 font-light mb-12 max-w-2xl mx-auto">
            Describe your ideal space, mood, or inspiration. 
            Our AI will generate a bespoke color palette and style direction instantly.
          </p>

          <div className="relative max-w-xl mx-auto mb-16">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., A calm living room inspired by the Japanese coast..."
              className="w-full bg-white/10 border border-white/20 rounded-full py-4 pl-6 pr-32 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              onKeyDown={(e) => e.key === 'Enter' && handleConsultation()}
            />
            <div className="absolute right-2 top-2 bottom-2">
              <Button 
                onClick={handleConsultation} 
                isLoading={loading}
                className="h-full !py-0 !bg-white !text-black hover:!bg-gray-200"
              >
                {!loading && <Wand2 className="w-4 h-4 mr-2" />}
                Generate
              </Button>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 md:p-12 text-left backdrop-blur-md"
            >
              <div className="flex flex-col md:flex-row gap-12">
                <div className="flex-1">
                   <h3 className="text-2xl font-semibold mb-2">{result.style}</h3>
                   <div className="h-0.5 w-12 bg-white/30 mb-6" />
                   <p className="text-gray-300 leading-relaxed font-light">
                     {result.suggestion}
                   </p>
                </div>
                
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-400 uppercase tracking-widest mb-4">Suggested Palette</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {result.palette.map((color, i) => (
                      <div key={i} className="flex items-center gap-3 bg-white/5 rounded-xl p-3 border border-white/5">
                        <div 
                          className="w-12 h-12 rounded-full shadow-inner ring-1 ring-white/10" 
                          style={{ backgroundColor: color }} 
                        />
                        <span className="text-sm font-mono text-gray-400">{color}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
