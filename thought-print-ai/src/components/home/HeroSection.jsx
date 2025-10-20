import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * Hero Section - Main headline with animated background
 * Shows the transformation from chaos to clarity
 */
const HeroSection = () => {
  const [nodes, setNodes] = useState([]);

  useEffect(() => {
    // Generate random nodes for the abstract animation
    const initialNodes = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      targetX: 50 + (i % 6) * 10 - 25,
      targetY: 30 + Math.floor(i / 6) * 15,
    }));
    setNodes(initialNodes);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-off-white to-gray-50">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {nodes.map((node) => (
            <motion.circle
              key={node.id}
              initial={{ cx: node.x, cy: node.y }}
              animate={{ 
                cx: node.targetX, 
                cy: node.targetY,
              }}
              transition={{ 
                duration: 2, 
                delay: 0.5,
                ease: "easeInOut" 
              }}
              r="0.5"
              fill="#1e40af"
            />
          ))}
          {nodes.map((node, i) => (
            i < nodes.length - 1 && (
              <motion.line
                key={`line-${node.id}`}
                initial={{ 
                  x1: node.x, 
                  y1: node.y,
                  x2: nodes[i + 1].x,
                  y2: nodes[i + 1].y,
                }}
                animate={{ 
                  x1: node.targetX, 
                  y1: node.targetY,
                  x2: nodes[i + 1].targetX,
                  y2: nodes[i + 1].targetY,
                }}
                transition={{ 
                  duration: 2, 
                  delay: 0.5,
                  ease: "easeInOut" 
                }}
                stroke="#1e40af"
                strokeWidth="0.1"
              />
            )
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-7xl font-bold text-charcoal mb-6 leading-tight"
        >
          Unlock the Structure of{' '}
          <span className="gradient-text">Your Ideas</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          Thought-Print AI decodes the linear flow of your words—your{' '}
          <span className="font-semibold text-charcoal">'thought-print'</span>—and 
          restores it to its original, multi-dimensional, and structured form. 
          We transform fleeting speech into permanent knowledge assets.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <a
            href="#input"
            className="inline-block px-10 py-4 bg-deep-blue text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Interpreting Now
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 text-sm text-gray-500 italic"
        >
          From Chaos to Clarity
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex items-start justify-center p-2"
        >
          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;

