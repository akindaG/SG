import React, { useState } from 'react';
import { motion } from 'framer-motion';

const contactInfo = [
  {
    title: 'Email',
    value: 'hello@snowgrowth.com',
    icon: '📧',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Phone',
    value: '+1 (555) 123-4567',
    icon: '📞',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Address',
    value: '123 Digital Ave, Tech City, TC 12345',
    icon: '📍',
    gradient: 'from-green-500 to-blue-500'
  },
  {
    title: 'Hours',
    value: 'Mon-Fri: 9AM-6PM PST',
    icon: '🕒',
    gradient: 'from-orange-500 to-red-500'
  }
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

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
                Get In <span className="bg-gradient-to-r from-cyan-400 to-blue-300 bg-clip-text text-transparent animate-pulse">Touch</span>
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed px-4 transform hover:scale-102 transition-transform duration-300">
                Ready to transform your digital presence? Let's discuss how we can help
                your business grow and succeed in the digital landscape.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-7xl mx-auto px-4 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-16 text-center"
            >
              Contact <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Information</span>
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactInfo.map((info, index) => (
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
                    {info.icon}
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                    {info.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {info.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm p-8 md:p-12 lg:p-16 rounded-3xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-8 text-center">
                Send Us a <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Message</span>
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label htmlFor="name" className="block text-white font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/15 transition-all duration-300"
                      placeholder="Your full name"
                    />
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                  >
                    <label htmlFor="email" className="block text-white font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/15 transition-all duration-300"
                      placeholder="your@email.com"
                    />
                  </motion.div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <label htmlFor="company" className="block text-white font-semibold mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/15 transition-all duration-300"
                    placeholder="Your company name"
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <label htmlFor="message" className="block text-white font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/15 transition-all duration-300 resize-none"
                    placeholder="Tell us about your project and how we can help..."
                  />
                </motion.div>
                <div className="text-center">
                  <motion.button
                    type="submit"
                    className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-semibold text-base md:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/25 relative overflow-hidden group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="relative z-10">Send Message →</span>
                    <motion.div 
                      className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 lg:py-28 px-6 sm:px-8 lg:px-12 relative">
          <div className="max-w-4xl mx-auto px-4 relative z-10">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-16 text-center"
            >
              Frequently Asked <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Questions</span>
            </motion.h2>
            <div className="space-y-6">
              {[
                {
                  question: "How long does it take to see results?",
                  answer: "Most clients see initial improvements within 30-60 days, with significant results typically visible within 3-6 months."
                },
                {
                  question: "Do you work with small businesses?",
                  answer: "Absolutely! We work with businesses of all sizes, from startups to enterprise companies."
                },
                {
                  question: "What's included in your digital marketing services?",
                  answer: "Our services include SEO, PPC advertising, social media marketing, content creation, web analytics, and strategic consulting."
                },
                {
                  question: "How do you measure success?",
                  answer: "We use data-driven metrics including ROI, conversion rates, traffic growth, and other KPIs specific to your business goals."
                }
              ].map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
                >
                  <h3 className="text-xl font-bold text-white mb-3 hover:text-cyan-400 transition-colors duration-300">
                    {faq.question}
                  </h3>
                  <p className="text-gray-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
