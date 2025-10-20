import { Link } from 'react-router-dom';

/**
 * Footer component with minimal, professional styling
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-auto bg-charcoal text-off-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold text-lg mb-4">Thought-Print AI</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Transforming fleeting words into solidified knowledge assets.
              From chaos to clarity.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-off-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-off-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/features" className="hover:text-off-white transition-colors">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Philosophy</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              "When clarity and original expression conflict, clarity always wins."
            </p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>&copy; {currentYear} Thought-Print AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

