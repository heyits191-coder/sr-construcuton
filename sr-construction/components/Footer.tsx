import React from 'react';
import { Instagram, Youtube } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'project-detail' | 'contact';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-sr-black py-20 px-6 text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        
        <div className="space-y-6">
          <div>
            <h3 className="text-2xl font-bold tracking-tighter mb-1">SR<span className="text-sr-green">.</span></h3>
            <p className="text-sm font-medium text-gray-400">Construction</p>
          </div>
          <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
            Bokaro's trusted partner for resilient structures and refined interiors. 
            Excellent in every structure.
          </p>
          <div className="flex gap-4">
             <a href="https://instagram.com/sr_construction_bokaro" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sr-green transition-colors">
               <Instagram className="w-5 h-5" />
             </a>
             <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-sr-green transition-colors">
               <Youtube className="w-5 h-5" />
             </a>
          </div>
        </div>

        <div className="flex gap-16 md:gap-32">
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sr-green">Company</h4>
            <button onClick={() => onNavigate('home')} className="text-left text-sm text-gray-400 hover:text-white transition-colors">Home</button>
            <button onClick={() => onNavigate('about')} className="text-left text-sm text-gray-400 hover:text-white transition-colors">About Us</button>
            <button onClick={() => onNavigate('services')} className="text-left text-sm text-gray-400 hover:text-white transition-colors">Services</button>
            <button onClick={() => onNavigate('portfolio')} className="text-left text-sm text-gray-400 hover:text-white transition-colors">Projects</button>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sr-green">Contact</h4>
            <p className="text-sm text-gray-400">Bokaro Steel City,<br/>Jharkhand, India</p>
            <p className="text-sm text-gray-400">+91 XXXXX XXXXX</p>
            <button onClick={() => onNavigate('contact')} className="text-left text-sm text-white underline hover:text-sr-green transition-colors">Get a Quote</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
        <p>© 2024 SR Construction. All rights reserved.</p>
        <p>Built with trust.</p>
      </div>
    </footer>
  );
};