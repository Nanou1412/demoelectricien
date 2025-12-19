import React from 'react';
import { Home, Building2, AlertTriangle, ShieldCheck, Zap, Lightbulb, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Home className="h-8 w-8" />,
    title: "Installation Résidentielle",
    description: "Mise aux normes, rénovation électrique complète, installation de prises et interrupteurs."
  },
  {
    icon: <AlertTriangle className="h-8 w-8" />,
    title: "Dépannage Urgence",
    description: "Intervention rapide 24/7 pour coupure de courant, court-circuit ou panne électrique."
  },
  {
    icon: <Building2 className="h-8 w-8" />,
    title: "Électricité Tertiaire",
    description: "Solutions pour bureaux et commerces : éclairage, réseaux informatiques, sécurité."
  },
  {
    icon: <ShieldCheck className="h-8 w-8" />,
    title: "Mise en Sécurité",
    description: "Diagnostic électrique, mise à la terre et remplacement de tableau électrique."
  },
  {
    icon: <Zap className="h-8 w-8" />,
    title: "Borne de Recharge",
    description: "Installation de bornes de recharge pour véhicules électriques (IRVE)."
  },
  {
    icon: <Lightbulb className="h-8 w-8" />,
    title: "Domotique",
    description: "Maison connectée : pilotage à distance du chauffage, volets et éclairage."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-yellow-600 font-bold tracking-wider uppercase text-sm">Nos Expertises</span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-6">Des solutions électriques <br/>sur mesure</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Que ce soit pour une urgence ou un projet de rénovation, nous apportons notre savoir-faire technique pour garantir votre sécurité.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">
              <div className="text-yellow-500 mb-6 bg-yellow-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-yellow-500 group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              <a href="#contact" className="inline-flex items-center text-yellow-600 font-semibold group-hover:text-yellow-700">
                En savoir plus <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;