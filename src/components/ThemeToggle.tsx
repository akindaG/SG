import { motion } from 'framer-motion';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <div className="relative w-6 h-6">
        <motion.div
          initial={false}
          animate={{
            scale: theme === 'dark' ? 0 : 1,
            rotate: theme === 'dark' ? 180 : 0,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <SunIcon className="w-5 h-5 text-yellow-500" />
        </motion.div>
        
        <motion.div
          initial={false}
          animate={{
            scale: theme === 'dark' ? 1 : 0,
            rotate: theme === 'dark' ? 0 : -180,
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <MoonIcon className="w-5 h-5 text-blue-400" />
        </motion.div>
      </div>
    </motion.button>
  );
}

export function ThemeToggleAdvanced() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div
      className="relative"
      whileHover={{ scale: 1.02 }}
    >
      <motion.button
        onClick={toggleTheme}
        className="relative flex items-center w-14 h-7 bg-gray-300 dark:bg-gray-600 rounded-full p-1 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        whileTap={{ scale: 0.98 }}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      >
        {/* Background gradient */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 dark:from-blue-600 dark:to-purple-600 opacity-80 transition-all duration-300" />
        
        {/* Toggle circle */}
        <motion.div
          layout
          className="relative z-10 w-5 h-5 bg-white dark:bg-gray-800 rounded-full shadow-lg flex items-center justify-center"
          animate={{
            x: theme === 'dark' ? 28 : 0,
          }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <motion.div
            animate={{
              rotate: theme === 'dark' ? 0 : 180,
              scale: theme === 'dark' ? 1 : 0.8,
            }}
            transition={{ duration: 0.3 }}
          >
            {theme === 'dark' ? (
              <MoonIcon className="w-3 h-3 text-blue-500" />
            ) : (
              <SunIcon className="w-3 h-3 text-yellow-500" />
            )}
          </motion.div>
        </motion.div>
        
        {/* Background icons */}
        <div className="absolute inset-0 flex items-center justify-between px-2 pointer-events-none">
          <motion.div
            animate={{ opacity: theme === 'light' ? 0.3 : 0.7 }}
            transition={{ duration: 0.3 }}
          >
            <SunIcon className="w-3 h-3 text-white" />
          </motion.div>
          <motion.div
            animate={{ opacity: theme === 'dark' ? 0.3 : 0.7 }}
            transition={{ duration: 0.3 }}
          >
            <MoonIcon className="w-3 h-3 text-white" />
          </motion.div>
        </div>
      </motion.button>
    </motion.div>
  );
}
