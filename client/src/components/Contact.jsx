import React from 'react';
import { Mail, MessageCircle, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      title: 'Email Us',
      value: 'meriska@ukufundabiz.co.za',
      icon: <Mail className="text-ukufundaOrange" size={28} />,
      link: 'mailto:meriska@ukufundabiz.co.za',
      label: 'Send an email'
    },
    {
      title: 'WhatsApp',
      value: '+27 73 223 4071',
      icon: <MessageCircle className="text-ukufundaOrange" size={28} />,
      link: 'https://wa.me/27732234071',
      label: 'Chat now'
    },
    {
      title: 'Call Us',
      value: '+27 73 223 4071',
      icon: <Phone className="text-ukufundaOrange" size={28} />,
      link: 'tel:+27732234071',
      label: 'Start a call'
    }
  ];

  return (
    <section id="contact" className="py-24 bg-ukufundaGrey text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Branding & Text */}
          <div>
            <h2 className="text-ukufundaOrange font-bold tracking-widest uppercase text-sm mb-4">Connect With Us</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-extrabold mb-6">
              Ready to <span className="text-ukufundaOrange">Transform</span> Your Workplace?
            </h3>
            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Whether you need HR advisory, talent acquisition, or compliance support, 
              we are just one click away. Choose your preferred way to reach out.
            </p>
            <div className="flex items-center gap-4 text-gray-300">
              <MapPin className="text-ukufundaOrange" />
              <span>Reservoir Hills, Durban, South Africa</span>
            </div>
          </div>

          {/* Right: Contact Links */}
          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <a 
                key={index}
                href={method.link}
                target={method.title === 'WhatsApp' ? "_blank" : "_self"}
                rel="noreferrer"
                className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-ukufundaOrange/50 transition-all group"
              >
                <div className="flex items-center gap-6">
                  <div className="p-4 rounded-xl bg-white/5 group-hover:bg-ukufundaOrange/10 transition-colors">
                    {method.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-medium">{method.title}</p>
                    <p className="text-lg font-bold text-white">{method.value}</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-ukufundaOrange opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                  <span className="text-sm font-bold">{method.label}</span>
                  <ArrowUpRight size={20} />
                </div>
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;