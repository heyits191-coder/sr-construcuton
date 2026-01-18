import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag } from 'lucide-react';

type Page = 'home' | 'about' | 'services' | 'portfolio' | 'project-detail' | 'contact';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (page: Page, hash?: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isActive = (pageName: Page) => {
    if (currentPage === pageName) return true;
    if (currentPage === 'project-detail' && pageName === 'portfolio') return true;
    return false;
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || isMobileMenuOpen ? 'bg-white/90 backdrop-blur-md border-b border-gray-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-12">
          <button onClick={() => handleNavClick('home')} className="flex flex-col items-start z-50 relative hover:opacity-80 transition-opacity group">
            <span className="text-2xl font-bold tracking-tighter text-sr-black leading-none">
              SR<span className="text-sr-green">.</span>
            </span>
            <span className="text-[10px] font-semibold tracking-[0.2em] text-gray-500 uppercase group-hover:text-sr-green transition-colors">Construction</span>
          </button>
          <div className="hidden md:flex gap-8 text-sm font-medium text-gray-500">
            <button onClick={() => handleNavClick('home')} className={`hover:text-sr-green transition-colors ${isActive('home') ? 'text-sr-black' : ''}`}>Home</button>
            <button onClick={() => handleNavClick('about')} className={`hover:text-sr-green transition-colors ${isActive('about') ? 'text-sr-black' : ''}`}>About</button>
            <button onClick={() => handleNavClick('services')} className={`hover:text-sr-green transition-colors ${isActive('services') ? 'text-sr-black' : ''}`}>Services</button>
            <button onClick={() => handleNavClick('portfolio')} className={`hover:text-sr-green transition-colors ${isActive('portfolio') ? 'text-sr-black' : ''}`}>Projects</button>
            <button onClick={() => handleNavClick('contact')} className={`hover:text-sr-green transition-colors ${isActive('contact') ? 'text-sr-black' : ''}`}>Contact</button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleNavClick('contact')}
            className="hidden md:block bg-sr-black text-white px-5 py-2 rounded-full text-xs font-semibold tracking-wide hover:bg-sr-green transition-colors"
          >
            GET QUOTE
          </button>
          <button 
            className="md:hidden text-sr-black z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transition-opacity duration-300 md:hidden flex flex-col pt-32 px-8 ${
        isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="flex flex-col gap-8 text-3xl font-bold text-sr-black">
          <button className="text-left hover:text-sr-green transition-colors" onClick={() => handleNavClick('home')}>Home</button>
          <button className="text-left hover:text-sr-green transition-colors" onClick={() => handleNavClick('about')}>About</button>
          <button className="text-left hover:text-sr-green transition-colors" onClick={() => handleNavClick('services')}>Services</button>
          <button className="text-left hover:text-sr-green transition-colors" onClick={() => handleNavClick('portfolio')}>Projects</button>
          <button className="text-left hover:text-sr-green transition-colors" onClick={() => handleNavClick('contact')}>Contact</button>
        </div>
      </div>
    </nav>
  );
};