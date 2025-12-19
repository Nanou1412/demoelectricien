import React from 'react';
import { Zap } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Zap className="h-6 w-6 text-yellow-500" />
              <span className="ml-2 text-xl font-bold">ElecPro</span>
            </div>
            <p className="text-gray-400">
              Votre partenaire de confiance pour tous travaux d'électricité générale. Qualité et sécurité garanties.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-yellow-500">Installation</a></li>
              <li><a href="#" className="hover:text-yellow-500">Dépannage</a></li>
              <li><a href="#" className="hover:text-yellow-500">Rénovation</a></li>
              <li><a href="#" className="hover:text-yellow-500">Mise aux normes</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Légal</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-yellow-500">Mentions légales</a></li>
              <li><a href="#" className="hover:text-yellow-500">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-yellow-500">CGV</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Urgence 24/7</h3>
            <p className="text-2xl font-bold text-yellow-500 mb-2">01 23 45 67 89</p>
            <p className="text-gray-400">Intervention en moins de 30 min sur Paris et banlieue.</p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
          <p>&copy; 2025 ElecPro. Tous droits réservés. Site démo.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;