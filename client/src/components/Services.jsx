import React from 'react';
import { Shield, Users, GraduationCap, Zap } from 'lucide-react';

const services = [
  {
    title: 'HR Advisory',
    desc: 'Tailored HR solutions to manage workplace challenges and ensure compliance.',
    icon: <Shield className="text-ukufundaOrange" size={32} />,
  },
  {
    title: 'Talent Acquisition',
    desc: 'AI-enabled talent strategies to find the right people for your culture.',
    icon: <Users className="text-ukufundaOrange" size={32} />,
  },
  {
    title: 'Learning & Development',
    desc: 'Programmes designed to strengthen leadership and technical capability.',
    icon: <GraduationCap className="text-ukufundaOrange" size={32} />,
  },
  {
    title: 'Process Improvement',
    desc: 'Driving sustainable growth through operational efficiency and strategy.',
    icon: <Zap className="text-ukufundaOrange" size={32} />,
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-ukufundaOrange font-bold tracking-widest uppercase text-sm">Our Expertise</h2>
          <p className="mt-2 text-4xl font-heading font-extrabold text-ukufundaGrey">Comprehensive Solutions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="p-8 rounded-2xl border border-gray-100 bg-ukufundaLight/30 hover:bg-white hover:shadow-2xl hover:shadow-ukufundaOrange/10 transition-all duration-300 group">
              <div className="mb-4 p-3 inline-block rounded-xl bg-white shadow-sm group-hover:bg-ukufundaOrange/5 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-ukufundaGrey mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;