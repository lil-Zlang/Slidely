import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * Navbar component with minimalist design and smooth navigation
 */
const Navbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/features', label: 'How It Works' },
  ];
  
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 bg-off-white/95 backdrop-blur-sm border-b border-gray-200 z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-deep-blue to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">T</span>
            </div>
            <span className="text-xl font-semibold text-charcoal">
              Thought-Print AI
            </span>
          </Link>
          
          <div className="flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'text-deep-blue'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-deep-blue"
                  />
                )}
              </Link>
            ))}
            <Link
              to="/#input"
              className="px-6 py-2 bg-deep-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
            >
              Try It Now
            </Link>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

