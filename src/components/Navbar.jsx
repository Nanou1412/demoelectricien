import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Zap } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <span className={`ml-2 text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}>ElecPro</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className={`${isScrolled ? 'text-gray-600 hover:text-yellow-500' : 'text-gray-200 hover:text-white'} font-medium transition-colors`}>Accueil</a>
            <a href="#services" className={`${isScrolled ? 'text-gray-600 hover:text-yellow-500' : 'text-gray-200 hover:text-white'} font-medium transition-colors`}>Services</a>
            <a href="#about" className={`${isScrolled ? 'text-gray-600 hover:text-yellow-500' : 'text-gray-200 hover:text-white'} font-medium transition-colors`}>À propos</a>
            <a href="#contact" className="bg-yellow-500 text-white px-6 py-2.5 rounded-full font-bold hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-lg flex items-center">
              <Phone className="h-4 w-4 mr-2" />
              01 23 45 67 89
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className={`${isScrolled ? 'text-gray-900' : 'text-white'} hover:text-yellow-500 focus:outline-none`}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t absolute w-full shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" className="block px-3 py-2 text-gray-600 hover:text-yellow-500 font-medium" onClick={() => setIsOpen(false)}>Accueil</a>
            <a href="#services" className="block px-3 py-2 text-gray-600 hover:text-yellow-500 font-medium" onClick={() => setIsOpen(false)}>Services</a>
            <a href="#about" className="block px-3 py-2 text-gray-600 hover:text-yellow-500 font-medium" onClick={() => setIsOpen(false)}>À propos</a>
            <a href="#contact" className="block px-3 py-2 text-yellow-600 font-bold" onClick={() => setIsOpen(false)}>01 23 45 67 89</a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;