import { motion } from 'framer-motion';
import { useState } from 'react';

/**
 * Three Step Process - Geologist, Journalist, Architect metaphors
 */
const ThreeStepProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: 'The Geologist',
      subtitle: 'Surveying Boundaries',
      icon: (
        <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      description: "Our AI first scans your entire text to identify 'semantic faults'—the natural topic shifts and logical breaks. This process segments your content into distinct 'thought-plates,' which become the foundation for each slide.",
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 1,
      title: 'The Journalist',
      subtitle: 'Distilling Headlines',
      icon: (
        <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      description: "For each segment, the AI acts like a sharp journalist, analyzing keywords and summary statements to craft an irresistible and precise headline that captures the core message.",
      color: 'from-indigo-500 to-indigo-600',
    },
    {
      id: 2,
      title: 'The Architect',
      subtitle: 'Constructing Structure',
      icon: (
        <svg className="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      description: "Finally, our AI becomes an architect. It identifies the function of each sentence—Definition, Example, Data, Core Argument—and rebuilds the content in a logical, refined, and powerful structure, removing all verbal clutter.",
      color: 'from-purple-500 to-purple-600',
    },
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            From Raw Text to Refined Knowledge
          </h2>
          <p className="text-xl text-gray-600">
            Our three-step mental process
          </p>
        </motion.div>

        {/* Desktop: Three columns */}
        <div className="hidden md:grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative group cursor-pointer"
              onMouseEnter={() => setActiveStep(index)}
            >
              <div className={`bg-gradient-to-br ${step.color} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 h-full`}>
                <div className="w-16 h-16 mb-6 text-white">
                  {step.icon}
                </div>
                <div className="mb-4">
                  <div className="text-sm font-semibold text-white/80 mb-1">
                    Step {index + 1}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {step.title}
                  </h3>
                  <p className="text-white/90 font-medium">
                    {step.subtitle}
                  </p>
                </div>
                <p className="text-white/90 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Tabs */}
        <div className="md:hidden">
          <div className="flex justify-center mb-6 space-x-2">
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(index)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeStep === index
                    ? 'bg-deep-blue text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                Step {index + 1}
              </button>
            ))}
          </div>

          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className={`bg-gradient-to-br ${steps[activeStep].color} p-8 rounded-2xl shadow-lg`}
          >
            <div className="w-16 h-16 mb-6 text-white">
              {steps[activeStep].icon}
            </div>
            <div className="mb-4">
              <h3 className="text-2xl font-bold text-white mb-1">
                {steps[activeStep].title}
              </h3>
              <p className="text-white/90 font-medium">
                {steps[activeStep].subtitle}
              </p>
            </div>
            <p className="text-white/90 leading-relaxed">
              {steps[activeStep].description}
            </p>
          </motion.div>
        </div>

        {/* Process Flow Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center space-x-4 bg-gray-50 px-8 py-4 rounded-full">
            <span className="text-sm font-semibold text-gray-700">Raw Text</span>
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="text-sm font-semibold text-deep-blue">Segment</span>
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="text-sm font-semibold text-indigo-600">Headline</span>
            <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            <span className="text-sm font-semibold text-purple-600">Structure</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThreeStepProcess;

