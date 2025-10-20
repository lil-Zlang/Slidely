import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

/**
 * Features/How It Works page with interactive demo
 */
const Features = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStage, setActiveStage] = useState(0);

  // Simulate scroll-based animation for the demo
  useEffect(() => {
    if (scrollProgress < 33) {
      setActiveStage(0);
    } else if (scrollProgress < 66) {
      setActiveStage(1);
    } else {
      setActiveStage(2);
    }
  }, [scrollProgress]);

  // Sample unstructured text
  const messyText = `So, um, what I'm trying to say is that, you know, machine learning is really important these days. Like, it's everywhere, right? Companies use it for, well, lots of things. For example, Netflix uses it to recommend shows. Also Amazon does something similar. And, uh, there's also the whole thing about data. You need data. Lots of data. The more data you have, the better your model works, generally speaking. Oh, and there are different types of machine learning - supervised, unsupervised, and reinforcement learning. Each one has its uses, you know?`;

  // Sample structured output
  const structuredSlides = [
    {
      headline: "The Ubiquity of Machine Learning",
      content: [
        { tag: "[Definition]", text: "Machine learning has become a foundational technology in modern business operations." },
        { tag: "[Core Argument]", text: "Its widespread adoption across industries demonstrates its essential value." },
      ]
    },
    {
      headline: "Real-World Applications",
      content: [
        { tag: "[Example]", text: "Netflix: Personalized content recommendation systems" },
        { tag: "[Example]", text: "Amazon: Product suggestions and demand forecasting" },
        { tag: "[Core Argument]", text: "Major platforms rely on ML to enhance user experience and drive engagement." },
      ]
    },
    {
      headline: "The Data Foundation",
      content: [
        { tag: "[Definition]", text: "Training data serves as the fuel for machine learning models." },
        { tag: "[Data]", text: "Model performance scales proportionally with dataset quality and size." },
        { tag: "[Core Argument]", text: "Data volume directly impacts prediction accuracy." },
      ]
    },
    {
      headline: "Machine Learning Paradigms",
      content: [
        { tag: "[Definition]", text: "Supervised Learning: Training with labeled data for prediction tasks" },
        { tag: "[Definition]", text: "Unsupervised Learning: Pattern discovery in unlabeled data" },
        { tag: "[Definition]", text: "Reinforcement Learning: Goal-oriented learning through trial and reward" },
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      {/* Hero Section */}
      <section className="py-24 px-6 bg-gradient-to-br from-deep-blue to-blue-700 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold mb-6"
          >
            How <span className="text-subtle-gold">It Works</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-blue-100 leading-relaxed"
          >
            Watch as chaos transforms into clarity through our three-stage process
          </motion.p>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-charcoal mb-4">
              Before & After: See the Transformation
            </h2>
            <p className="text-lg text-gray-600">
              Use the slider to see how we transform unstructured text into elegant presentations
            </p>
          </motion.div>

          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Progress Control */}
            <div className="p-6 bg-gray-100 border-b border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold text-gray-600">Transformation Progress</span>
                <span className="text-sm font-semibold text-deep-blue">{Math.round(scrollProgress)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={scrollProgress}
                onChange={(e) => setScrollProgress(Number(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #1e40af ${scrollProgress}%, #d1d5db ${scrollProgress}%)`
                }}
              />
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                <span>Raw Text</span>
                <span>Segmented</span>
                <span>Headlines Added</span>
                <span>Fully Structured</span>
              </div>
            </div>

            {/* Split View */}
            <div className="grid md:grid-cols-2 divide-x divide-gray-200">
              {/* Left: Before */}
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  <h3 className="text-lg font-bold text-gray-700">Before: Unstructured Text</h3>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 h-96 overflow-y-auto border border-gray-200">
                  <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                    {messyText}
                  </p>
                </div>
              </div>

              {/* Right: After */}
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <h3 className="text-lg font-bold text-gray-700">After: Structured Presentation</h3>
                </div>
                <div className="h-96 overflow-y-auto space-y-4">
                  {structuredSlides.map((slide, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ 
                        opacity: scrollProgress > (index * 25) ? 1 : 0.3,
                        scale: scrollProgress > (index * 25) ? 1 : 0.95,
                      }}
                      transition={{ duration: 0.3 }}
                      className={`bg-white border-2 rounded-lg p-4 ${
                        scrollProgress > (index * 25) ? 'border-deep-blue shadow-md' : 'border-gray-200'
                      }`}
                    >
                      <h4 className="text-lg font-bold text-charcoal mb-3">
                        {slide.headline}
                      </h4>
                      <div className="space-y-2">
                        {slide.content.map((item, i) => (
                          <div key={i} className="flex items-start">
                            <span className="inline-block px-2 py-0.5 bg-deep-blue/10 text-deep-blue text-xs font-semibold rounded mr-2 flex-shrink-0">
                              {item.tag}
                            </span>
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {item.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Deep Dive */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-charcoal mb-4">
              The Three-Stage Process: Deep Dive
            </h2>
          </motion.div>

          <div className="space-y-16">
            {/* Stage 1 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="md:w-1/3">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                  <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-3xl font-bold text-charcoal mb-4">
                  Stage 1: The Geologist
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Our AI analyzes the entire text corpus to identify <span className="font-semibold">'semantic faults'</span>—
                  natural breaking points where topics shift or new concepts emerge.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 rounded-r-lg p-4">
                  <p className="text-gray-700">
                    <span className="font-semibold">Key Technology:</span> Natural language processing 
                    identifies topic boundaries, similar to how a geologist identifies fault lines in rock formations.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stage 2 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row-reverse items-center gap-8"
            >
              <div className="md:w-1/3">
                <div className="w-32 h-32 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                  <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-3xl font-bold text-charcoal mb-4">
                  Stage 2: The Journalist
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  For each identified segment, advanced algorithms extract the core message and 
                  craft a <span className="font-semibold">compelling, precise headline</span>.
                </p>
                <div className="bg-indigo-50 border-l-4 border-indigo-500 rounded-r-lg p-4">
                  <p className="text-gray-700">
                    <span className="font-semibold">Key Technology:</span> Summarization models and 
                    keyword extraction work together to distill complex ideas into clear headlines.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stage 3 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              <div className="md:w-1/3">
                <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
                  <svg className="w-16 h-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-3xl font-bold text-charcoal mb-4">
                  Stage 3: The Architect
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-4">
                  Each sentence is classified by function—<span className="font-semibold">Definition, Example, Data, Core Argument</span>—
                  and rebuilt into a logical, refined structure.
                </p>
                <div className="bg-purple-50 border-l-4 border-purple-500 rounded-r-lg p-4">
                  <p className="text-gray-700">
                    <span className="font-semibold">Key Technology:</span> Semantic classification 
                    and logical flow analysis create the final, elegant presentation structure.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Output Specifications */}
      <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-charcoal mb-4">
              Output Specifications
            </h2>
            <p className="text-xl text-gray-600">
              Clean, semantic HTML ready for any platform
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-deep-blue"
            >
              <svg className="w-12 h-12 text-deep-blue mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              <h3 className="text-xl font-bold text-charcoal mb-2">Semantic HTML</h3>
              <p className="text-gray-600">
                No bloated code. Just clean, standards-compliant markup.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-indigo-600"
            >
              <svg className="w-12 h-12 text-indigo-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
              <h3 className="text-xl font-bold text-charcoal mb-2">Minimalist Design</h3>
              <p className="text-gray-600">
                Focus on content, not distraction. Pure typography and whitespace.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white rounded-xl p-6 shadow-lg border-t-4 border-purple-600"
            >
              <svg className="w-12 h-12 text-purple-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              <h3 className="text-xl font-bold text-charcoal mb-2">Platform Ready</h3>
              <p className="text-gray-600">
                Import into Notion, Obsidian, or any tool that accepts HTML.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gradient-to-br from-deep-blue to-blue-700 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Content?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Experience the power of thought-structure interpretation for yourself.
            </p>
            <a
              href="/#input"
              className="inline-block px-10 py-4 bg-subtle-gold text-charcoal text-lg font-bold rounded-lg hover:bg-yellow-500 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Start Interpreting Now
            </a>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Features;

