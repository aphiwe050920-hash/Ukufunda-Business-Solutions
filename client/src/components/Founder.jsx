import React from 'react';
// Import as a namespace to prevent the "Missing Export" SyntaxError
import * as Lucide from 'lucide-react'; 
import ceoPhoto from '../assets/ceo-profile.jpeg'; 

const Founder = () => {
  // Safe Icon extraction: handles 'Linkedin', 'LinkedinIcon', or fallbacks
  const LinkedinIcon = Lucide.Linkedin || Lucide.LinkedinIcon || Lucide.User;
  const QuoteIcon = Lucide.Quote || Lucide.MessageSquare;

  const expertise = [
    "Employee Relations & Talent Acquisition",
    "Learning & Development",
    "Organizational Culture & Wellness",
    "Payroll & Rewards"
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: CEO Profile Picture Container */}
          <div className="w-full lg:w-5/12 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-50 aspect-[4/5] bg-gray-100 group">
              <img 
                src={ceoPhoto} 
                alt="Meriska Pillay - Founder of Ukufunda" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              <div className="absolute bottom-6 left-6">
                <a 
                  href="https://www.linkedin.com/in/meriska-pillay-ukufundabiz" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/90 backdrop-blur-md p-3 rounded-xl shadow-lg text-ukufundaGrey hover:text-ukufundaOrange transition-all flex items-center gap-2 font-bold text-sm active:scale-95"
                >
                  <LinkedinIcon size={20} />
                  Connect on LinkedIn
                </a>
              </div>
            </div>
            
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-ukufundaOrange/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-ukufundaGrey/5 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-7/12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ukufundaGrey/5 text-ukufundaGrey font-bold text-xs uppercase tracking-widest mb-6">
              Founder & CEO
            </div>
            
            <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-ukufundaGrey mb-2">
              Meriska <span className="text-ukufundaOrange">Pillay</span>
            </h2>
            <p className="text-ukufundaOrange font-bold mb-8 flex items-center gap-2">
              <span className="h-px w-8 bg-ukufundaOrange"></span>
              Human Capital Specialist
            </p>

            <div className="relative">
              <QuoteIcon className="absolute -top-6 -left-6 text-ukufundaOrange/10" size={100} />
              
              <div className="relative z-10 space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  Ukufunda Business Solutions, where empowering SMEs is at the heart of our mission. 
                  As Founder and passionate advocate for business growth, I believe that a thriving 
                  economy relies on the success of its smallest yet most agile players.
                </p>
                <p>
                  Since 2018, our team of experts has been dedicated to sharing knowledge and 
                  expertise in key areas such as:
                </p>
                
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  {expertise.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-base font-semibold text-ukufundaGrey group">
                      <div className="h-2 w-2 rounded-full bg-ukufundaOrange transition-transform group-hover:scale-150"></div>
                      {item}
                    </li>
                  ))}
                </ul>

                <p className="pt-4 border-t border-gray-100 italic">
                  Together, we're committed to uplifting and growing businesses, fostering a culture of 
                  excellence, and making a meaningful impact on our country's economic landscape. 
                  Let's connect and explore how we can support your business growth journey.
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Founder;