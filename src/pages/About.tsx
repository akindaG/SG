import React from 'react';
import { motion } from 'framer-motion';

const teamMembers = [
  {
    name: 'Sarah Johnson',
    role: 'CEO & Founder',
    bio: 'Visionary leader with 15+ years in digital marketing and business strategy.',
    image: '👩‍💼',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Michael Chen',
    role: 'CTO',
    bio: 'Tech innovator specializing in AI-driven marketing solutions and data analytics.',
    image: '👨‍💻',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Creative Director',
    bio: 'Award-winning designer with expertise in brand identity and user experience.',
    image: '👩‍🎨',
    gradient: 'from-green-500 to-blue-500'
  },
  {
    name: 'David Kim',
    role: 'Head of Strategy',
    bio: 'Strategic thinker focused on ROI optimization and growth hacking.',
    image: '👨‍💼',
    gradient: 'from-orange-500 to-red-500'
  }
];

const values = [
  {
    title: 'Innovation',
    description: 'We stay ahead of digital trends and embrace cutting-edge technologies.',
    icon: '🚀',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Results',
    description: 'Data-driven strategies that deliver measurable business outcomes.',
    icon: '📈',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Partnership',
    description: 'We work as an extension of your team, not just a service provider.',
    icon: '🤝',
    gradient: 'from-green-500 to-blue-500'
  },
  {
    title: 'Transparency',
    description: 'Clear communication and honest reporting in everything we do.',
    icon: '💎',
    gradient: 'from-orange-500 to-red-500'
  }
];

export default function About() {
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
                About <span className="bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent animate-pulse">SnowGrowth</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 transform hover:scale-102 transition-transform duration-300">
                We're a team of digital marketing experts passionate about helping businesses
                thrive in the digital landscape through innovative strategies and cutting-edge technology.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-6xl mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm p-8 md:p-12 lg:p-16 rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 text-center">
                Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Story</span>
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    Founded in 2020, SnowGrowth emerged from a simple belief: every business deserves 
                    to grow and succeed in the digital world. What started as a small team of passionate 
                    marketers has evolved into a full-service digital agency.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed mb-6">
                    We've helped over 500 businesses transform their digital presence, generating 
                    millions in revenue and building lasting relationships with their customers.
                  </p>
                  <p className="text-lg text-gray-300 leading-relaxed">
                    Today, we continue to push boundaries, embrace new technologies, and deliver 
                    exceptional results for our clients across various industries.
                  </p>
                </div>
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 p-8 rounded-2xl border border-cyan-500/30"
                  >
                    <div className="text-6xl mb-4">🎯</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Our Mission</h3>
                    <p className="text-gray-300">
                      To empower businesses with innovative digital marketing solutions 
                      that drive growth and create lasting impact.
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-16 text-center"
            >
              Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Values</span>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-300 text-center group"
                >
                  <motion.div 
                    className="text-4xl mb-6 group-hover:scale-110 transition-all duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {value.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-16 text-center"
            >
              Meet Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Team</span>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-300 text-center group"
                >
                  <motion.div 
                    className="text-6xl mb-6 group-hover:scale-110 transition-all duration-300"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {member.image}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-cyan-400 font-semibold mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                    {member.role}
                  </p>
                  <p className="text-gray-300 leading-relaxed text-sm group-hover:text-gray-200 transition-colors duration-300">
                    {member.bio}
                  </p>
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
                Ready to Work 
                <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent animate-pulse"> Together?</span>
              </motion.h2>
              <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
                Let's discuss how we can help your business grow and succeed in the digital world.
              </p>
              <motion.button 
                className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-base md:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 relative overflow-hidden group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <span className="relative z-10">Get In Touch →</span>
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
