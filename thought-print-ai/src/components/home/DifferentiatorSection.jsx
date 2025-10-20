import { motion } from 'framer-motion';

/**
 * Differentiator Section - Explains loyalty to intent, not just text
 */
const DifferentiatorSection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block mb-6"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-deep-blue to-blue-600 rounded-full flex items-center justify-center shadow-lg">
              <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </motion.div>

          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-8">
            Loyalty to <span className="gradient-text">Intent</span>, Not Just the Original Text
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-10 border-t-4 border-deep-blue"
          >
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              We are <span className="font-bold text-charcoal">not a mindless photocopier</span>. 
              When language is confusing or redundant, our AI's duty is to discern the 
              <span className="italic"> true intent</span> behind the words and present it with 
              absolute clarity.
            </p>

            <div className="flex items-center justify-center space-x-8 my-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-3 mx-auto">
                  <svg className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-600">Blind Copying</p>
              </div>

              <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>

              <div className="text-center">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-3 mx-auto">
                  <svg className="w-12 h-12 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-gray-600">Intent Discovery</p>
              </div>
            </div>

            <div className="bg-deep-blue/5 border-l-4 border-deep-blue rounded-r-lg p-6">
              <p className="text-lg font-semibold text-charcoal">
                "When clarity and original expression conflict, clarity always wins."
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-8 text-gray-600 leading-relaxed"
          >
            This commitment to <span className="font-semibold">meaning over mere words</span> is 
            what transforms good content into <span className="font-semibold">exceptional knowledge assets</span>.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default DifferentiatorSection;

