import { motion, AnimatePresence } from 'framer-motion';

/**
 * ResultsDisplay - Shows the structured output after processing
 */
const ResultsDisplay = ({ slides, onClose }) => {
  return (
    <AnimatePresence>
      {slides && slides.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-deep-blue to-blue-600 text-white p-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold mb-1">✨ Transformation Complete</h2>
                <p className="text-blue-100">Your structured presentation is ready</p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 transition-colors flex items-center justify-center"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[calc(85vh-140px)]">
              <div className="space-y-6">
                {slides.map((slide, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-white border-2 border-deep-blue/20 rounded-xl p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-8 h-8 bg-deep-blue text-white rounded-lg flex items-center justify-center font-bold mr-3">
                        {index + 1}
                      </div>
                      <h3 className="text-xl font-bold text-charcoal">
                        {slide.headline}
                      </h3>
                    </div>
                    
                    <div className="space-y-3 pl-11">
                      {slide.content.map((item, i) => (
                        <div key={i} className="flex items-start">
                          <span className="inline-block px-2 py-1 bg-deep-blue/10 text-deep-blue text-xs font-semibold rounded mr-3 flex-shrink-0 mt-0.5">
                            {item.tag}
                          </span>
                          <p className="text-gray-700 leading-relaxed">
                            {item.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Export Options */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: slides.length * 0.1 + 0.2 }}
                className="mt-8 p-6 bg-gradient-to-r from-deep-blue/5 to-blue-50 rounded-xl border border-deep-blue/20"
              >
                <h4 className="font-bold text-charcoal mb-3">📦 Export Your Presentation</h4>
                <p className="text-gray-600 text-sm mb-4">
                  Your structured presentation is ready to be exported to various formats.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 bg-deep-blue text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm">
                    Download HTML
                  </button>
                  <button className="px-4 py-2 bg-white border-2 border-deep-blue text-deep-blue rounded-lg hover:bg-deep-blue/5 transition-colors font-medium text-sm">
                    Copy to Clipboard
                  </button>
                  <button className="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm">
                    Export to Notion
                  </button>
                </div>
              </motion.div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">{slides.length}</span> slides generated
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-charcoal text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResultsDisplay;

