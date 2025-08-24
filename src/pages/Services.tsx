import React from 'react';
import { motion } from 'framer-motion';

const services = [
  {
    title: 'Digital Strategy',
    description: 'Comprehensive digital strategies tailored to your business goals',
    features: [
      'Market Analysis',
      'Competitor Research',
      'Goal Setting',
      'KPI Definition',
      'ROI Tracking',
    ],
    icon: '🎯',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Content Marketing',
    description: 'Engaging content that connects with your target audience',
    features: [
      'Content Strategy',
      'Blog Posts',
      'Social Media Content',
      'Email Newsletters',
      'Video Production',
    ],
    icon: '✍️',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'SEO Optimization',
    description: 'Improve your search engine rankings and online visibility',
    features: [
      'Keyword Research',
      'On-Page SEO',
      'Technical SEO',
      'Link Building',
      'Performance Tracking',
    ],
    icon: '🔍',
    gradient: 'from-green-500 to-blue-500'
  },
  {
    title: 'Social Media Marketing',
    description: 'Build and engage your social media community',
    features: [
      'Platform Strategy',
      'Content Calendar',
      'Community Management',
      'Paid Advertising',
      'Analytics & Reporting',
    ],
    icon: '💬',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    title: 'PPC Advertising',
    description: 'Targeted advertising campaigns that drive results',
    features: [
      'Campaign Strategy',
      'Ad Creation',
      'Budget Management',
      'A/B Testing',
      'Conversion Tracking',
    ],
    icon: '🎯',
    gradient: 'from-teal-500 to-green-500'
  },
  {
    title: 'Web Analytics',
    description: 'Data-driven insights to optimize your digital presence',
    features: [
      'Data Collection',
      'Performance Analysis',
      'User Behavior',
      'Conversion Analysis',
      'Custom Reporting',
    ],
    icon: '📊',
    gradient: 'from-indigo-500 to-purple-500'
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white relative overflow-hidden">
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-[70vh] flex items-center justify-center px-6 sm:px-8 lg:px-12 pt-20">
          <div className="max-w-7xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="px-4"
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight transform hover:scale-105 transition-transform duration-300">
                Our <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent animate-pulse">Services</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 transform hover:scale-102 transition-transform duration-300">
                Comprehensive digital marketing solutions designed to help your business thrive
                in the digital landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-300 hover:bg-white/10 group"
                >
                  <motion.div 
                    className={`text-4xl mb-6 bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-all duration-300`}
                    whileHover={{ rotate: 180, scale: 1.2 }}
                    transition={{ duration: 0.4 }}
                  >
                    {service.icon}
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-gray-200 transition-colors duration-300">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li
                        key={featureIndex}
                        className="flex items-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.1 }}
                      >
                        <motion.span 
                          className="w-2 h-2 rounded-full bg-cyan-400 mr-3 flex-shrink-0"
                          whileHover={{ scale: 1.3 }}
                          transition={{ duration: 0.2 }}
                        />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-5xl mx-auto text-center px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01 }}
              className="bg-white/5 backdrop-blur-sm p-8 md:p-12 lg:p-16 rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              <motion.h2 
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                Ready to Transform Your 
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-pulse"> Digital Presence?</span>
              </motion.h2>
              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                Let's discuss how our services can help you achieve your business goals.
                Schedule a free consultation today.
              </p>
              <motion.button 
                className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-base md:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <span className="relative z-10">Schedule Consultation →</span>
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
