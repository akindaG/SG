import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'E-commerce Growth Campaign',
    client: 'TechStore Pro',
    category: 'Digital Marketing',
    description: 'Increased online sales by 300% through targeted SEO and PPC campaigns.',
    results: ['300% sales increase', '150% traffic growth', '45% conversion rate improvement'],
    image: '',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Brand Identity Redesign',
    client: 'Green Energy Solutions',
    category: 'Branding & Design',
    description: 'Complete brand overhaul that positioned the company as an industry leader.',
    results: ['Brand recognition +200%', 'Lead generation +180%', 'Market share +25%'],
    image: '',
    gradient: 'from-green-500 to-blue-500'
  },
  {
    title: 'Social Media Strategy',
    client: 'FitLife Wellness',
    category: 'Social Media',
    description: 'Built engaged community of 100K+ followers across all platforms.',
    results: ['100K+ followers', '500% engagement increase', '80% lead conversion'],
    image: '',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'SEO Optimization Project',
    client: 'Local Restaurant Chain',
    category: 'SEO & Analytics',
    description: 'Dominated local search results and increased foot traffic significantly.',
    results: ['#1 local rankings', '250% organic traffic', '40% revenue increase'],
    image: '',
    gradient: 'from-orange-500 to-red-500'
  },
  {
    title: 'Content Marketing Campaign',
    client: 'Tech Startup',
    category: 'Content Strategy',
    description: 'Established thought leadership through strategic content creation.',
    results: ['1M+ content views', '300% lead quality', '150% brand awareness'],
    image: '',
    gradient: 'from-indigo-500 to-purple-500'
  },
  {
    title: 'PPC Advertising Success',
    client: 'Fashion Retailer',
    category: 'Paid Advertising',
    description: 'Optimized ad spend to achieve maximum ROI across all channels.',
    results: ['400% ROAS', '60% cost reduction', '200% conversion increase'],
    image: '',
    gradient: 'from-pink-500 to-rose-500'
  }
];

const categories = ['All', 'Digital Marketing', 'Branding & Design', 'Social Media', 'SEO & Analytics', 'Content Strategy', 'Paid Advertising'];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = React.useState('All');

  const filteredProjects = selectedCategory === 'All' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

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
                Our <span className="bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent animate-pulse">Portfolio</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 transform hover:scale-102 transition-transform duration-300">
                Discover how we've helped businesses transform their digital presence
                and achieve remarkable growth through innovative strategies.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Filter Section */}
        <section className="py-12 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-4 mb-16"
            >
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {filteredProjects.map((project, index) => (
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
                    className="text-6xl mb-6 group-hover:scale-110 transition-all duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {project.image}
                  </motion.div>
                  
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-semibold mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-cyan-400 font-semibold mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                      {project.client}
                    </p>
                  </div>
                  
                  <p className="text-gray-300 leading-relaxed mb-6 group-hover:text-gray-200 transition-colors duration-300">
                    {project.description}
                  </p>
                  
                  <div className="space-y-2">
                    <h4 className="text-white font-semibold mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                      Key Results:
                    </h4>
                    {project.results.map((result, resultIndex) => (
                      <motion.div
                        key={resultIndex}
                        className="flex items-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: resultIndex * 0.1 }}
                      >
                        <motion.span 
                          className="w-2 h-2 rounded-full bg-cyan-400 mr-3 flex-shrink-0"
                          whileHover={{ scale: 1.3 }}
                          transition={{ duration: 0.2 }}
                        />
                        {result}
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-6xl mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm p-8 md:p-12 lg:p-16 rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-12 text-center">
                Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Impact</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { number: '500+', label: 'Projects Completed', icon: '' },
                  { number: '200+', label: 'Happy Clients', icon: '' },
                  { number: '300%', label: 'Average Growth', icon: '' },
                  { number: '99%', label: 'Client Satisfaction', icon: '' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.05 }}
                    className="text-center group"
                  >
                    <motion.div 
                      className="text-4xl mb-4 group-hover:scale-110 transition-all duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      {stat.icon}
                    </motion.div>
                    <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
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
                Ready to Be Our Next 
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-pulse"> Success Story?</span>
              </motion.h2>
              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                Let's discuss your project and create a customized strategy that delivers exceptional results.
              </p>
              <motion.button 
                className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-base md:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <span className="relative z-10">Start Your Project →</span>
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
