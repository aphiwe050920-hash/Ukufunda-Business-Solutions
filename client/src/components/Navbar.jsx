import React, { useState } from 'react';
import { Menu, X, Briefcase, Users, ShieldCheck, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Updated links to match the sections we've built
  const navLinks = [
    { name: 'Services', href: '#services', icon: <Briefcase size={18} /> },
    { name: 'About', href: 'about', icon: <Users size={18} /> },
    { name: 'Contact', href: '#contact', icon: <Phone size={18} /> },
  ];

  const handleScroll = (id) => {
    setIsOpen(false); // Close mobile menu when a link is clicked
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="text-2xl font-heading font-bold text-ukufundaGrey">
              UKUFUNDA<span className="text-ukufundaOrange"> BUSINESS SOLUTIONS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={() => handleScroll(link.href.replace('#', ''))}
                className="flex items-center gap-2 text-ukufundaGrey hover:text-ukufundaOrange transition-colors font-medium"
              >
                {link.icon}
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleScroll('contact')}
              className="bg-ukufundaOrange text-white px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all shadow-lg shadow-ukufundaOrange/20 flex items-center gap-2"
            >
              <Phone size={18} />
              Get in Touch
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-ukufundaGrey">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-xl animate-in slide-in-from-top duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={() => handleScroll(link.href.replace('#', ''))}
                className="flex w-full items-center gap-4 px-3 py-4 text-base font-medium text-ukufundaGrey border-b border-gray-50 last:border-0"
              >
                <span className="text-ukufundaOrange">{link.icon}</span>
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => handleScroll('contact')}
              className="w-full mt-4 bg-ukufundaOrange text-white py-4 rounded-xl font-bold shadow-lg flex justify-center items-center gap-2"
            >
              <Phone size={20} />
              Get in Touch
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;