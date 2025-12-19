import React from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <span className="text-yellow-500 font-bold tracking-wider uppercase text-sm">Contactez-nous</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 mt-2">Parlons de votre projet</h2>
            <p className="text-xl text-gray-400 mb-12">
              Une urgence ? Un projet de rénovation ? Notre équipe est à votre écoute pour vous apporter la meilleure solution.
            </p>

            <div className="space-y-8">
              <div className="flex items-start p-6 bg-gray-800 rounded-xl border border-gray-700 hover:border-yellow-500/50 transition-colors">
                <div className="bg-yellow-500/10 p-3 rounded-lg mr-4">
                  <Phone className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Téléphone</h3>
                  <p className="text-2xl font-bold text-white mb-1">01 23 45 67 89</p>
                  <p className="text-sm text-yellow-500">Disponible 24/7 pour les urgences</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-gray-800 p-3 rounded-lg mr-4">
                  <Mail className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Email</h3>
                  <p className="text-gray-400">contact@elecpro-demo.fr</p>
                  <p className="text-sm text-gray-500">Réponse sous 24h</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gray-800 p-3 rounded-lg mr-4">
                  <MapPin className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Zone d'intervention</h3>
                  <p className="text-gray-400">Paris et toute l'Île-de-France</p>
                  <p className="text-sm text-gray-500">Déplacement gratuit sur devis</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-gray-800 p-3 rounded-lg mr-4">
                  <Clock className="h-6 w-6 text-yellow-500" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Horaires</h3>
                  <p className="text-gray-400">Lundi - Vendredi : 8h - 19h</p>
                  <p className="text-gray-400">Samedi : 9h - 17h</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 md:p-10 shadow-2xl text-gray-900">
            <h3 className="text-2xl font-bold mb-6">Demande de devis gratuit</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                  <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none" placeholder="Jean Dupont" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                  <input type="tel" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none" placeholder="06 12 34 56 78" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none" placeholder="jean.dupont@email.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Type d'intervention</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none">
                  <option>Dépannage urgent</option>
                  <option>Installation électrique</option>
                  <option>Rénovation</option>
                  <option>Mise aux normes</option>
                  <option>Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows="4" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none" placeholder="Décrivez votre besoin..."></textarea>
              </div>

              <button type="submit" className="w-full bg-yellow-500 text-white px-6 py-4 rounded-lg font-bold text-lg hover:bg-yellow-600 transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center">
                <Send className="w-5 h-5 mr-2" />
                Envoyer ma demande
              </button>
              <p className="text-xs text-gray-500 text-center mt-4">
                Vos données sont confidentielles. Réponse sous 24h garantie.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;