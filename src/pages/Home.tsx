import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden">
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-6 sm:px-8 lg:px-12">
          <div className="max-w-7xl mx-auto text-center">
            <div className="px-4">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8 leading-tight transform hover:scale-105 transition-transform duration-500">
                Snow<span className="bg-gradient-to-r from-cyan-400 via-blue-300 to-purple-400 bg-clip-text text-transparent animate-pulse">Growth</span>
              </h1>
              <p className="text-xl md:text-2xl lg:text-3xl text-gray-200 max-w-5xl mx-auto leading-relaxed mb-12 px-4 transform hover:scale-102 transition-transform duration-300">
                Transforming digital landscapes with cutting-edge technology and immersive experiences. 
                Where innovation meets imagination.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center px-4">
                <Link
                  to="/services"
                  className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 transform hover:scale-105 overflow-hidden"
                >
                  <span className="relative z-10">Explore Services →</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Link>
                
                <Link
                  to="/portfolio"
                  className="group px-8 py-4 border-2 border-cyan-400 rounded-full text-cyan-400 font-semibold text-lg transition-all duration-300 hover:bg-cyan-400 hover:text-blue-900 transform hover:scale-105"
                >
                  View Portfolio
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-16 lg:py-24 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold mb-6 transform hover:scale-105 transition-transform duration-300">
                Our <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Services</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
                Comprehensive digital solutions tailored to your business needs
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {[
                {
                  title: 'Digital Strategy',
                  description: 'Comprehensive digital transformation roadmaps',
                  icon: '🚀'
                },
                {
                  title: 'Web Development',
                  description: 'Cutting-edge websites and applications',
                  icon: '💻'
                },
                {
                  title: '3D Experiences',
                  description: 'Immersive interactive digital environments',
                  icon: '🌐'
                }
              ].map((service, index) => (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-300 transform hover:scale-105 hover:bg-white/10"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
            <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight transform hover:scale-105 transition-transform duration-300">
              Ready to <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-pulse">Transform</span>?
            </h2>
            <p className="text-xl md:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              Let's create something extraordinary together. Your digital transformation starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <Link
                to="/contact"
                className="group relative px-10 py-5 bg-gradient-to-r from-orange-500 to-red-600 rounded-full text-white font-bold text-xl transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/25 transform hover:scale-110 overflow-hidden"
              >
                <span className="relative z-10">Start Your Journey →</span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
              
              <Link
                to="/about"
                className="group px-10 py-5 border-2 border-orange-400 rounded-full text-orange-400 font-bold text-xl transition-all duration-300 hover:bg-orange-400 hover:text-white transform hover:scale-110"
              >
                Learn More
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
