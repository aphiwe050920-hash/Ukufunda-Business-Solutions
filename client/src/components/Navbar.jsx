import React, { useState } from 'react';
import { Menu, X, Briefcase, Users, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // FIXED: Added # to about and ensured naming consistency
  const navLinks = [
    { name: 'Services', href: '#services', icon: <Briefcase size={18} /> },
    { name: 'About', href: '#about', icon: <Users size={18} /> },
    { name: 'Contact', href: '#contact', icon: <Phone size={18} /> },
  ];

  const handleScroll = (id) => {
    setIsOpen(false); 
    // Remove the # if it exists to get the clean ID
    const cleanId = id.replace('#', '');
    const element = document.getElementById(cleanId);
    if (element) {
      // Adding a small offset for the fixed navbar
      const offset = 80; 
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Section - Responsive text sizing */}
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer select-none" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <span className="text-lg md:text-2xl font-heading font-bold text-ukufundaGrey leading-tight">
              UKUFUNDA<span className="text-ukufundaOrange block md:inline md:ml-2">BUSINESS SOLUTIONS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => handleScroll(link.href)}
                className="flex items-center gap-2 text-ukufundaGrey hover:text-ukufundaOrange transition-colors font-semibold"
              >
                {link.icon}
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleScroll('contact')}
              className="bg-ukufundaOrange text-white px-6 py-2 rounded-full font-bold hover:scale-105 transition-all shadow-lg shadow-ukufundaOrange/20 flex items-center gap-2"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-ukufundaGrey p-2 active:bg-gray-100 rounded-lg transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Full width dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-8 space-y-1">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleScroll(link.href)}
                className="flex w-full items-center gap-4 px-4 py-4 text-lg font-bold text-ukufundaGrey active:bg-ukufundaOrange/5 active:text-ukufundaOrange rounded-xl transition-all"
              >
                <span className="text-ukufundaOrange">{link.icon}</span>
                {link.name}
              </button>
            ))}
            <div className="pt-4 px-2">
              <button 
                onClick={() => handleScroll('contact')}
                className="w-full bg-ukufundaOrange text-white py-4 rounded-2xl font-bold shadow-lg flex justify-center items-center gap-3 active:scale-95 transition-transform"
              >
                <Phone size={20} />
                Get in Touch
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;