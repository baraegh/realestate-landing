import React, { useState, useEffect } from 'react';
import { Home, MapPin, TrendingUp, Award, Phone, Mail, Search, Building, Key, Users, Calendar, ChevronRight } from 'lucide-react';
import './animations.css';

// Import images
import featuredPropertyImg from './images/featured-property.jpg';
import apartmentImg from './images/apartment.jpg';
import villaImg from './images/villa.jpg';
import penthouseImg from './images/penthouse.jpg';
import agentImg from './images/agent.jpg';

export default function RealEstateLanding() {
  const [propertyType, setPropertyType] = useState('all');

  useEffect(() => {
    // Initialize scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const animationClass = entry.target.dataset.animation;
          if (animationClass) {
            entry.target.classList.add(animationClass);
          }
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe all elements with data-animation attribute
    const animatedElements = document.querySelectorAll('[data-animation]');
    animatedElements.forEach((el) => observer.observe(el));

    return () => {
      animatedElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const properties = [
    {
      type: 'Appartement',
      location: 'California, Casablanca',
      price: '1,850,000 DH',
      beds: 3,
      baths: 2,
      area: '145 m²',
      image: 'modern-apartment'
    },
    {
      type: 'Villa',
      location: 'Bouskoura, Casablanca',
      price: '4,500,000 DH',
      beds: 5,
      baths: 4,
      area: '380 m²',
      image: 'luxury-villa'
    },
    {
      type: 'Penthouse',
      location: 'Anfa, Casablanca',
      price: '6,200,000 DH',
      beds: 4,
      baths: 3,
      area: '280 m²',
      image: 'penthouse'
    },
  ];

  const services = [
    { icon: Search, title: 'Recherche Personnalisée', desc: 'Je trouve le bien parfait selon vos critères' },
    { icon: TrendingUp, title: 'Analyse de Marché', desc: 'Évaluation précise et stratégie d\'investissement' },
    { icon: Key, title: 'Accompagnement Complet', desc: 'De la visite jusqu\'à la signature chez le notaire' },
    { icon: Users, title: 'Réseau Exclusif', desc: 'Accès à des propriétés hors marché' },
  ];

  const stats = [
    { number: '250+', label: 'Biens Vendus' },
    { number: '15 Ans', label: 'D\'Expérience' },
    { number: '98%', label: 'Clients Satisfaits' },
    { number: '2.5M', label: 'Volume de Ventes' },
  ];

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-700 to-amber-900 rounded flex items-center justify-center">
              <Home className="text-white" size={24} />
            </div>
            <div>
              <div className="font-serif text-xl font-bold text-stone-900">Rachid Bennani</div>
              <div className="text-xs text-amber-700 font-semibold tracking-wide">EXPERT IMMOBILIER</div>
            </div>
          </div>
          
          <div className="hidden md:flex gap-8 font-medium text-sm">
            <a href="#properties" className="text-stone-600 hover:text-amber-700 transition-colors">PROPRIÉTÉS</a>
            <a href="#services" className="text-stone-600 hover:text-amber-700 transition-colors">SERVICES</a>
            <a href="#about" className="text-stone-600 hover:text-amber-700 transition-colors">À PROPOS</a>
            <a href="#contact" className="text-stone-600 hover:text-amber-700 transition-colors">CONTACT</a>
          </div>

          <a 
            href="#contact"
            className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-2.5 rounded font-semibold text-sm transition-all shadow-md hover:shadow-lg"
          >
            Consultation
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-stone-50 to-stone-100"></div>
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23b45309' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-block mb-6 px-4 py-2 bg-amber-100 border border-amber-200 rounded-full">
              <span className="text-amber-800 font-semibold text-sm">🏆 Expert reconnu depuis 2010</span>
            </div>

            <h1 className="font-serif text-6xl md:text-7xl font-bold mb-6 leading-tight text-stone-900">
              Votre partenaire immobilier de confiance
            </h1>

            <p className="text-xl text-stone-600 mb-8 leading-relaxed">
              Spécialiste de l'immobilier haut de gamme à Casablanca. 
              Je vous accompagne dans vos projets d'achat, vente et investissement.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="#properties"
                className="px-8 py-4 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded shadow-lg hover:shadow-xl transition-all text-center"
              >
                Voir les Propriétés
              </a>
              <a 
                href="tel:+212600000000"
                className="px-8 py-4 border-2 border-amber-700 text-amber-800 hover:bg-amber-50 font-semibold rounded transition-all text-center flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Appelez-moi
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.slice(0, 2).map((stat, idx) => (
                <div key={idx} className="border-l-4 border-amber-700 pl-4">
                  <div className="text-3xl font-bold text-amber-700">{stat.number}</div>
                  <div className="text-sm text-stone-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Featured Property Card */}
          <div className="relative">
            <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
              {/* Image */}
              <img 
                src={featuredPropertyImg}
                alt="Villa Moderne - Featured Property"
                className="w-full h-80 object-cover"
              />
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="text-sm font-semibold text-amber-700 mb-1">EN VEDETTE</div>
                    <h3 className="text-2xl font-serif font-bold text-stone-900">Villa Moderne</h3>
                    <p className="text-stone-600 flex items-center gap-1 mt-1">
                      <MapPin size={16} />
                      Bouskoura, Casablanca
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-amber-700">4.5M</div>
                    <div className="text-sm text-stone-500">DH</div>
                  </div>
                </div>

                <div className="flex gap-6 py-4 border-t border-stone-200">
                  <div className="text-center">
                    <div className="font-bold text-lg text-stone-900">5</div>
                    <div className="text-xs text-stone-500">Chambres</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-lg text-stone-900">4</div>
                    <div className="text-xs text-stone-500">Salles de bain</div>
                  </div>
                  <div className="text-center">
                    <div className="font-bold text-lg text-stone-900">380</div>
                    <div className="text-xs text-stone-500">m²</div>
                  </div>
                </div>

                <a 
                  href="#contact"
                  className="block w-full py-3 bg-amber-700 hover:bg-amber-800 text-white text-center font-semibold rounded transition-all"
                >
                  Demander une Visite
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16" data-animation="animate-fade-in-up" style={{ opacity: 0 }}>
            <h2 className="font-serif text-5xl font-bold mb-4 text-stone-900">Services Personnalisés</h2>
            <div className="w-24 h-1 bg-amber-700 mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg max-w-2xl mx-auto">
              Un accompagnement sur mesure à chaque étape de votre projet immobilier
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx}
                data-animation="animate-fade-in-up"
                className="bg-stone-50 border border-stone-200 p-8 rounded-lg hover:shadow-lg hover:border-amber-700 transition-all group hover:-translate-y-2 duration-300"
                style={{ 
                  opacity: 0,
                  animationDelay: `${idx * 100}ms`
                }}
              >
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-amber-700 transition-colors">
                  <service.icon className="text-amber-700 group-hover:text-white transition-colors" size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold mb-3 text-stone-900">{service.title}</h3>
                <p className="text-stone-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-24 px-6 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16" data-animation="animate-fade-in-up" style={{ opacity: 0 }}>
            <h2 className="font-serif text-5xl font-bold mb-4 text-stone-900">Propriétés Sélectionnées</h2>
            <div className="w-24 h-1 bg-amber-700 mx-auto mb-6"></div>
            <p className="text-stone-600 text-lg">
              Une sélection de biens d'exception à Casablanca
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {properties.map((property, idx) => {
              const propertyImages = [
                apartmentImg,
                villaImg,
                penthouseImg
              ];
              return (
                <div 
                  key={idx}
                  data-animation="animate-scale-in"
                  className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all group hover:-translate-y-2 duration-300"
                  style={{ 
                    opacity: 0,
                    animationDelay: `${idx * 100}ms`
                  }}
                >
                  {/* Image */}
                  <div className="h-64 overflow-hidden relative">
                    <img 
                      src={propertyImages[idx]} 
                      alt={property.type}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-amber-700 text-white px-3 py-1 rounded text-sm font-semibold">
                      {property.type}
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">{property.type}</h3>
                        <p className="text-stone-600 flex items-center gap-1">
                          <MapPin size={16} />
                          {property.location}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-amber-700">{property.price.split(' ')[0]}</div>
                        <div className="text-sm text-stone-500">DH</div>
                      </div>
                    </div>

                    <div className="flex gap-4 py-4 border-t border-stone-200 text-sm">
                      <span className="text-stone-600"><strong>{property.beds}</strong> ch</span>
                      <span className="text-stone-400">•</span>
                      <span className="text-stone-600"><strong>{property.baths}</strong> sdb</span>
                      <span className="text-stone-400">•</span>
                      <span className="text-stone-600"><strong>{property.area}</strong></span>
                    </div>

                    <a 
                      href="#contact"
                      className="flex items-center justify-center gap-2 w-full py-3 border-2 border-amber-700 text-amber-700 hover:bg-amber-700 hover:text-white font-semibold rounded transition-all group/btn"
                    >
                      Plus de détails
                      <ChevronRight className="group-hover/btn:translate-x-1 transition-transform" size={18} />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <a 
              href="#contact"
              className="inline-block px-8 py-4 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded shadow-lg hover:shadow-xl transition-all hover:scale-105 transform"
            >
              Voir Toutes les Propriétés
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div data-animation="animate-fade-in-left" style={{ opacity: 0 }}>
            <h2 className="font-serif text-5xl font-bold mb-6 text-stone-900">
              Rachid Bennani
            </h2>
            <div className="w-24 h-1 bg-amber-700 mb-8"></div>
            
            <div className="space-y-4 text-stone-600 leading-relaxed text-lg">
              <p>
                Avec 15 ans d'expérience dans l'immobilier de prestige à Casablanca, 
                j'ai développé une expertise unique du marché local.
              </p>
              <p>
                Ma mission est simple : vous offrir un service personnalisé et transparent, 
                basé sur une connaissance approfondie du secteur et un réseau exclusif.
              </p>
              <p>
                Que vous cherchiez à acheter, vendre ou investir, je m'engage à 
                défendre vos intérêts avec professionnalisme et intégrité.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex items-center gap-3 bg-amber-50 px-4 py-3 rounded hover:bg-amber-100 transition-colors">
                <Award className="text-amber-700" size={24} />
                <span className="font-semibold text-stone-900">Certifié RICS</span>
              </div>
              <div className="flex items-center gap-3 bg-amber-50 px-4 py-3 rounded hover:bg-amber-100 transition-colors">
                <TrendingUp className="text-amber-700" size={24} />
                <span className="font-semibold text-stone-900">Top 5% Agents</span>
              </div>
            </div>
          </div>

          <div data-animation="animate-fade-in-right" style={{ opacity: 0 }} className="relative">
            <img 
              src={agentImg}
              alt="Rachid Bennani - Expert Immobilier"
              className="rounded-lg shadow-2xl w-full object-cover h-96"
            />
            <div className="grid grid-cols-2 gap-4 mt-6">
              {stats.map((stat, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow hover:-translate-y-1 duration-300">
                  <div className="text-3xl font-bold text-amber-700 mb-2">{stat.number}</div>
                  <div className="text-sm text-stone-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-stone-900 to-stone-800 text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16" data-animation="animate-fade-in-down" style={{ opacity: 0 }}>
            <h2 className="font-serif text-5xl font-bold mb-4">Discutons de Votre Projet</h2>
            <p className="text-stone-300 text-lg">
              Consultation gratuite et sans engagement
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8" data-animation="animate-fade-in-left" style={{ opacity: 0 }}>
              <div>
                <h3 className="text-2xl font-serif font-bold mb-6 text-amber-400">Contactez-moi</h3>
                <div className="space-y-4">
                  <a href="tel:+212600000000" className="flex items-center gap-4 text-stone-300 hover:text-amber-400 transition-colors hover:scale-105 transform duration-300">
                    <div className="w-12 h-12 bg-amber-700/20 rounded-full flex items-center justify-center">
                      <Phone className="text-amber-400" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400">Téléphone</div>
                      <div className="font-semibold">+212 600 000 000</div>
                    </div>
                  </a>

                  <a href="mailto:r.bennani@immobilier.ma" className="flex items-center gap-4 text-stone-300 hover:text-amber-400 transition-colors hover:scale-105 transform duration-300">
                    <div className="w-12 h-12 bg-amber-700/20 rounded-full flex items-center justify-center">
                      <Mail className="text-amber-400" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400">Email</div>
                      <div className="font-semibold">r.bennani@immobilier.ma</div>
                    </div>
                  </a>

                  <div className="flex items-center gap-4 text-stone-300 hover:scale-105 transform duration-300 cursor-pointer">
                    <div className="w-12 h-12 bg-amber-700/20 rounded-full flex items-center justify-center">
                      <MapPin className="text-amber-400" size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-stone-400">Bureau</div>
                      <div className="font-semibold">Boulevard Zerktouni, Casablanca</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-4" data-animation="animate-fade-in-right" style={{ opacity: 0 }}>
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Prénom"
                  className="px-4 py-3 bg-stone-800 border border-stone-700 rounded text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none transition-colors"
                />
                <input
                  type="text"
                  placeholder="Nom"
                  className="px-4 py-3 bg-stone-800 border border-stone-700 rounded text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none transition-colors"
                />
              </div>
              <input
                type="tel"
                placeholder="Téléphone"
                className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <select className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded text-white focus:border-amber-500 focus:outline-none transition-colors">
                <option>Je souhaite...</option>
                <option>Acheter un bien</option>
                <option>Vendre mon bien</option>
                <option>Investir</option>
                <option>Une estimation</option>
              </select>
              <textarea
                placeholder="Décrivez votre projet..."
                rows="4"
                className="w-full px-4 py-3 bg-stone-800 border border-stone-700 rounded text-white placeholder-stone-500 focus:border-amber-500 focus:outline-none transition-colors resize-none"
              ></textarea>
              <button
                type="submit"
                className="w-full py-4 bg-amber-700 hover:bg-amber-600 text-white font-semibold rounded shadow-lg hover:shadow-xl transition-all hover:scale-105 transform"
              >
                Envoyer ma Demande
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-950 py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-700 to-amber-900 rounded flex items-center justify-center">
              <Home className="text-white" size={20} />
            </div>
            <div className="font-serif text-xl font-bold text-white">Rachid Bennani</div>
          </div>
          <p className="text-stone-400 text-sm">© 2026 Rachid Bennani Immobilier. Expert en immobilier de prestige.</p>
        </div>
      </footer>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Inter:wght@400;500;600;700&display=swap');
        
        .font-serif {
          font-family: 'Libre Baskerville', serif;
        }
        
        * {
          font-family: 'Inter', sans-serif;
        }
      `}</style>
    </div>
  );
}
