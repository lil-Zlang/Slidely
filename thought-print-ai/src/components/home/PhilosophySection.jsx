import { motion } from 'framer-motion';

/**
 * Philosophy Section - Explains the core principle
 * "Presentation is Thought"
 */
const PhilosophySection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-8">
            Our Guiding Principle:{' '}
            <span className="gradient-text">Presentation is Thought</span>
          </h2>

          <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl mb-6"
            >
              A speaker's words carry the <span className="font-semibold text-charcoal">DNA of their thought structure</span>. 
              Our AI performs <span className="italic">'thought-structure gene sequencing'</span> to 
              reveal the brilliant ideas hidden within colloquial or disorganized text.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="relative my-12 p-8 bg-white rounded-xl shadow-lg border-l-4 border-deep-blue"
            >
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <svg className="w-12 h-12 text-deep-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-charcoal mb-3">
                    The Archaeologist's Method
                  </h3>
                  <p className="text-lg text-gray-700">
                    We are an <span className="font-semibold">archaeologist</span>, 
                    excavating the foundational arguments from the messy soil of raw expression. 
                    We don't just transcribe—we <span className="italic">interpret</span>, 
                    we <span className="italic">structure</span>, 
                    we <span className="italic">illuminate</span>.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-lg text-gray-600 italic"
            >
              "Every presentation is a crystallized thought-form. 
              Our mission is to help yours emerge with perfect clarity."
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;

