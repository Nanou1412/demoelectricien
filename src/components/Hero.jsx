import React from 'react';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div id="home" className="relative min-h-screen flex items-center bg-gray-900">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80"
          alt="Electrician working"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-gray-900/40"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="md:w-2/3 lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-400 text-sm font-medium mb-6">
              <Star className="w-4 h-4 mr-2 fill-yellow-400" />
              Élu meilleur artisan 2024
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              L'Excellence <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600">Électrique</span>
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Ne laissez pas vos problèmes électriques attendre. 
              Intervention rapide, expertise certifiée et tarifs transparents.
              La qualité professionnelle au service de votre sécurité.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a href="#contact" className="group bg-yellow-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(234,179,8,0.3)] flex items-center justify-center">
                Obtenir un devis gratuit
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="tel:0123456789" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-colors flex items-center justify-center">
                Urgence 24/7
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-gray-800 pt-8">
              <div className="flex items-center text-gray-300">
                <div className="bg-gray-800 p-2 rounded-lg mr-3">
                  <CheckCircle className="text-yellow-500 h-5 w-5" />
                </div>
                <span className="font-medium">Devis Gratuit<br/><span className="text-sm text-gray-500">Sans engagement</span></span>
              </div>
              <div className="flex items-center text-gray-300">
                <div className="bg-gray-800 p-2 rounded-lg mr-3">
                  <CheckCircle className="text-yellow-500 h-5 w-5" />
                </div>
                <span className="font-medium">Garantie Décennale<br/><span className="text-sm text-gray-500">Assurance incluse</span></span>
              </div>
              <div className="flex items-center text-gray-300">
                <div className="bg-gray-800 p-2 rounded-lg mr-3">
                  <CheckCircle className="text-yellow-500 h-5 w-5" />
                </div>
                <span className="font-medium">Intervention 30min<br/><span className="text-sm text-gray-500">Sur Paris & IDF</span></span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;