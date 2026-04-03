import React from 'react';
import { ArrowRight } from 'lucide-react';
import logo from '../assets/ukufunda-logo.jpeg'; // Ensure the path matches your file

const Hero = () => {
  const scrollToServices = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
          
          {/* Left Content */}
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ukufundaOrange/10 text-ukufundaOrange font-semibold text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ukufundaOrange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ukufundaOrange"></span>
              </span>
              Empowering South African Workplaces
            </div>
            
            <h1 className="text-4xl tracking-tight font-extrabold text-ukufundaGrey sm:text-5xl md:text-6xl font-heading leading-tight">
              Where People and <br />
              <span className="text-ukufundaOrange">Performance Thrive.</span>
            </h1>
            
            <p className="mt-6 text-lg text-gray-600 sm:text-xl leading-relaxed">
              Practical, tailored solutions across HR, Talent Management, and Compliance. 
              Founded on authenticity and driven by meaningful results.
            </p>

            <div className="mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
              <button 
                onClick={scrollToServices}
                className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-xl text-white bg-ukufundaOrange hover:bg-opacity-90 md:py-4 md:text-lg md:px-10 shadow-xl shadow-ukufundaOrange/20 transition-all active:scale-95"
              >
                Our Services
                <ArrowRight className="ml-2" size={20} />
              </button>
              <button 
                onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
                className="mt-3 sm:mt-0 flex items-center justify-center px-8 py-3 border-2 border-ukufundaGrey text-base font-bold rounded-xl text-ukufundaGrey hover:bg-ukufundaGrey hover:text-white md:py-4 md:text-lg md:px-10 transition-all active:scale-95"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Right Visual - Pure Logo Card */}
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-3xl shadow-2xl overflow-hidden border-8 border-white bg-white group">
              <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-gray-50 to-ukufundaLight h-96 flex items-center justify-center p-12 transition-all duration-500 group-hover:scale-105">
                
                {/* Logo with subtle glow */}
                <div className="relative">
                  <div className="absolute -inset-10 bg-ukufundaOrange/5 rounded-full blur-3xl"></div>
                  <img 
                    src={logo} 
                    alt="Ukufunda Logo" 
                    className="relative h-64 w-auto object-contain drop-shadow-sm"
                  />
                </div>
                
              </div>
            </div>
            
            {/* Decorative element to add depth */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-ukufundaOrange/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-ukufundaGrey/5 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;