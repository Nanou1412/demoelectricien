import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sophie Martin",
    role: "Propriétaire",
    content: "Intervention très rapide pour une panne totale un dimanche. L'électricien était courtois, professionnel et le prix était tout à fait correct. Je recommande vivement !",
    rating: 5
  },
  {
    name: "Pierre Dubois",
    role: "Gérant de boutique",
    content: "Installation complète de l'éclairage de mon magasin. Travail soigné, délais respectés et excellents conseils pour réduire ma consommation d'énergie.",
    rating: 5
  },
  {
    name: "Marie Leroy",
    role: "Architecte",
    content: "Je travaille régulièrement avec ElecPro sur mes chantiers de rénovation. C'est un partenaire fiable qui fournit toujours un travail de haute qualité.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos clients</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 h-8 w-8 text-yellow-200" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
              <div>
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;