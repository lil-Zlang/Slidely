import { motion } from 'framer-motion';

/**
 * About Us page - Mission and philosophy
 */
const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-charcoal to-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            Our <span className="text-subtle-gold">Ultimate Mission</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed"
          >
            To transform fleeting 'flowing words' into 'solidified knowledge assets' 
            that can be permanently locked, reactivated, and infinitely shared.
          </motion.p>
        </div>
      </section>

      {/* Mission Details */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16"
          >
            <h2 className="text-4xl font-bold text-charcoal mb-8 text-center">
              Why We Exist
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="text-xl leading-relaxed mb-6">
                In an age where information flows endlessly, most knowledge evaporates 
                the moment it's spoken or written. Brilliant insights from lectures, 
                meetings, podcasts, and conversations disappear into the void—lost 
                because they were never properly <span className="font-semibold text-charcoal">structured</span>, 
                never truly <span className="font-semibold text-charcoal">captured</span>, 
                never made <span className="font-semibold text-charcoal">permanent</span>.
              </p>
              <p className="text-xl leading-relaxed">
                We exist to help serious learners maximize their{' '}
                <span className="font-bold text-deep-blue">knowledge ROI</span> by making 
                every idea perfectly clear and accessible. We believe that every significant 
                thought deserves to be preserved in its most refined form.
              </p>
            </div>
          </motion.div>

          {/* Core Beliefs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-charcoal mb-12 text-center">
              Our Core Beliefs
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border-l-4 border-deep-blue">
                <div className="w-12 h-12 bg-deep-blue rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">1</span>
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">
                  Structure is Intelligence
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  The way information is organized is as important as the information 
                  itself. Clarity of structure reveals clarity of thought.
                </p>
              </div>

              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-8 border-l-4 border-indigo-600">
                <div className="w-12 h-12 bg-indigo-600 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">2</span>
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">
                  Words Carry DNA
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Every speaker's words contain the genetic code of their thinking. 
                  Our job is to sequence that code and reveal the blueprint.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-l-4 border-purple-600">
                <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">3</span>
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">
                  Clarity Over Fidelity
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  We serve the speaker's <span className="italic">intent</span>, not their 
                  exact words. Perfect communication trumps perfect transcription.
                </p>
              </div>

              <div className="bg-gradient-to-br from-gold-50 to-yellow-100 rounded-2xl p-8 border-l-4 border-subtle-gold">
                <div className="w-12 h-12 bg-subtle-gold rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white font-bold text-xl">4</span>
                </div>
                <h3 className="text-2xl font-bold text-charcoal mb-4">
                  Knowledge is Capital
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  Structured knowledge is an asset that compounds over time. We're building 
                  your intellectual wealth, one presentation at a time.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Thought-Print Concept */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-charcoal mb-8 text-center">
              The <span className="gradient-text">Thought-Print</span> Interpreter
            </h2>
            
            <div className="bg-white rounded-2xl shadow-xl p-10 mb-8">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                A <span className="font-bold text-deep-blue">thought-print</span> is the 
                unique pattern of logic, structure, and meaning embedded in any piece of 
                communication. Just as a fingerprint is unique to an individual, a 
                thought-print is unique to each idea.
              </p>
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                When someone speaks or writes, their words create a{' '}
                <span className="italic">linear stream</span>—a one-dimensional flow that 
                unfolds over time. But the <span className="font-semibold">original thought</span> 
                {' '}behind those words is <span className="font-semibold">multi-dimensional</span>, 
                with hierarchies, connections, and structures that can't be fully captured 
                in a sequential format.
              </p>
              <div className="bg-deep-blue/5 border-l-4 border-deep-blue rounded-r-lg p-6">
                <p className="text-lg font-semibold text-charcoal mb-2">
                  Our Technology
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Thought-Print AI acts as an interpreter—reconstructing the original 
                  multi-dimensional thought structure from its linear expression. We don't 
                  just organize text; we <span className="font-semibold">resurrect the 
                  original architecture of ideas</span>.
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-lg text-gray-600 italic">
                "We are archaeologists of the mind, excavating the structures that lie beneath the surface of words."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-charcoal text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join Us in Building a World of Clarity
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Every transformation you create with Thought-Print AI is a step toward 
              a more structured, clear, and accessible knowledge ecosystem.
            </p>
            <a
              href="/#input"
              className="inline-block px-10 py-4 bg-deep-blue text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Your First Interpretation
            </a>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;

