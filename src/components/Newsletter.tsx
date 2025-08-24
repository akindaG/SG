import { motion } from 'framer-motion';
import { useState } from 'react';
import { EnvelopeIcon, CheckCircleIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';

interface NewsletterProps {
  variant?: 'default' | 'minimal' | 'card';
  className?: string;
}

export function Newsletter({ variant = 'default', className = '' }: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setStatus('error');
      setMessage('Please enter your email address');
      return;
    }
    
    if (!validateEmail(email)) {
      setStatus('error');
      setMessage('Please enter a valid email address');
      return;
    }

    setStatus('loading');
    
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate success (you would integrate with your newsletter service here)
      setStatus('success');
      setMessage('Thanks for subscribing! Check your email to confirm.');
      setEmail('');
      
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 5000);
      
    } catch (error) {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
      
      // Reset after 3 seconds
      setTimeout(() => {
        setStatus('idle');
        setMessage('');
      }, 3000);
    }
  };

  if (variant === 'minimal') {
    return (
      <div className={`max-w-md mx-auto ${className}`}>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              disabled={status === 'loading' || status === 'success'}
            />
            {status === 'success' && (
              <CheckCircleIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500" />
            )}
          </div>
          <motion.button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: status === 'loading' || status === 'success' ? 1 : 1.02 }}
            whileTap={{ scale: status === 'loading' || status === 'success' ? 1 : 0.98 }}
          >
            {status === 'loading' ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
            ) : status === 'success' ? (
              <CheckCircleIcon className="w-5 h-5" />
            ) : (
              'Subscribe'
            )}
          </motion.button>
        </form>
        
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-2 text-sm ${
              status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}
          >
            {message}
          </motion.p>
        )}
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className={`bg-white/10 dark:bg-gray-800/30 backdrop-blur-sm rounded-lg p-6 border border-white/20 dark:border-gray-700/30 ${className}`}
      >
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <EnvelopeIcon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
            Stay Updated
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Get the latest marketing insights and industry trends delivered to your inbox
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              disabled={status === 'loading' || status === 'success'}
            />
            {status === 'success' && (
              <CheckCircleIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500" />
            )}
          </div>
          
          <motion.button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:scale-105 transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            whileHover={{ scale: status === 'loading' || status === 'success' ? 1 : 1.02 }}
            whileTap={{ scale: status === 'loading' || status === 'success' ? 1 : 0.98 }}
          >
            {status === 'loading' ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                Subscribing...
              </div>
            ) : status === 'success' ? (
              <div className="flex items-center justify-center">
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Subscribed!
              </div>
            ) : (
              'Subscribe to Newsletter'
            )}
          </motion.button>
        </form>
        
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-3 rounded-lg flex items-start ${
              status === 'success' 
                ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' 
                : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'
            }`}
          >
            {status === 'success' ? (
              <CheckCircleIcon className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
            ) : (
              <ExclamationTriangleIcon className="w-5 h-5 mr-2 mt-0.5 flex-shrink-0" />
            )}
            <span className="text-sm">{message}</span>
          </motion.div>
        )}
        
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-4 text-center">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </motion.div>
    );
  }

  // Default variant
  return (
    <div className={`max-w-2xl mx-auto text-center ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Stay Ahead of the Curve
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Join 10,000+ marketers getting weekly insights on 3D marketing trends, case studies, and growth strategies
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <div className="flex-1 relative">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              disabled={status === 'loading' || status === 'success'}
            />
            {status === 'success' && (
              <CheckCircleIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-green-500" />
            )}
          </div>
          
          <motion.button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            whileHover={{ scale: status === 'loading' || status === 'success' ? 1 : 1.05 }}
            whileTap={{ scale: status === 'loading' || status === 'success' ? 1 : 0.95 }}
          >
            {status === 'loading' ? (
              <div className="flex items-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2" />
                Subscribing...
              </div>
            ) : status === 'success' ? (
              <div className="flex items-center">
                <CheckCircleIcon className="w-5 h-5 mr-2" />
                Subscribed!
              </div>
            ) : (
              'Get Free Insights'
            )}
          </motion.button>
        </form>
        
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 text-sm ${
              status === 'success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}
          >
            {message}
          </motion.p>
        )}
        
        <div className="flex items-center justify-center mt-6 space-x-6 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center">
            <CheckCircleIcon className="w-4 h-4 mr-1 text-green-500" />
            No spam, ever
          </div>
          <div className="flex items-center">
            <CheckCircleIcon className="w-4 h-4 mr-1 text-green-500" />
            Unsubscribe anytime
          </div>
          <div className="flex items-center">
            <CheckCircleIcon className="w-4 h-4 mr-1 text-green-500" />
            Weekly insights
          </div>
        </div>
      </motion.div>
    </div>
  );
}
