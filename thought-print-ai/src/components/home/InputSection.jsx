import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import ResultsDisplay from './ResultsDisplay';

/**
 * Input Section - Where users can paste text or enter a URL
 */
const InputSection = () => {
  const [inputMode, setInputMode] = useState('text'); // 'text' or 'url'
  const [textInput, setTextInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState(null);

  // Intelligent text processing function
  const processText = (text) => {
    // Clean and analyze the text
    const cleanText = text.trim();
    const sentences = cleanText.split(/[.!?]+/).filter(s => s.trim().length > 10);
    const words = cleanText.split(/\s+/);
    const wordCount = words.length;
    
    // Extract key phrases and topics
    const extractKeyPhrases = (text) => {
      // Look for phrases with "is", "are", "means", "refers to" (definitions)
      const definitionPattern = /([^.!?]*(?:is|are|means|refers to|defined as)[^.!?]*)/gi;
      const definitions = [...text.matchAll(definitionPattern)].map(m => m[0].trim());
      
      // Look for examples ("for example", "such as", "like", "including")
      const examplePattern = /([^.!?]*(?:for example|such as|like|including|for instance)[^.!?]*)/gi;
      const examples = [...text.matchAll(examplePattern)].map(m => m[0].trim());
      
      // Look for numbers and data
      const dataPattern = /([^.!?]*\d+[^.!?]*)/g;
      const dataPoints = [...text.matchAll(dataPattern)].map(m => m[0].trim());
      
      // Extract key topics (capitalized words, repeated words)
      const topicWords = words
        .filter(w => w.length > 4 && /^[A-Z]/.test(w))
        .filter((w, i, arr) => arr.indexOf(w) === i)
        .slice(0, 5);
      
      return { definitions, examples, dataPoints, topicWords };
    };
    
    const { definitions, examples, dataPoints, topicWords } = extractKeyPhrases(cleanText);
    
    // Segment text into logical sections
    const segmentText = (sentences) => {
      const segments = [];
      const segmentSize = Math.ceil(sentences.length / 3);
      
      for (let i = 0; i < sentences.length; i += segmentSize) {
        segments.push(sentences.slice(i, i + segmentSize));
      }
      
      return segments;
    };
    
    const segments = segmentText(sentences);
    const slides = [];
    
    // Generate headline based on content
    const generateHeadline = (segment, index, topics) => {
      const segmentText = segment.join('. ');
      
      // Try to extract a key concept
      if (topics && topics.length > 0 && segmentText.toLowerCase().includes(topics[0].toLowerCase())) {
        return `${topics[0]}: Core Concepts`;
      }
      
      // Look for question words
      if (/\b(what|why|how|when|where)\b/i.test(segmentText)) {
        return segmentText.split(/[.!?]/)[0].trim().slice(0, 60).replace(/^(um|uh|so|well|like),?\s*/gi, '') + '?';
      }
      
      // Default headlines based on position
      const defaultHeadlines = [
        'Main Thesis & Foundation',
        'Supporting Arguments & Evidence',
        'Key Insights & Conclusions'
      ];
      
      return defaultHeadlines[index] || `Key Point ${index + 1}`;
    };
    
    // Create slides from segments
    segments.forEach((segment, index) => {
      if (segment.length === 0) return;
      
      const slideContent = [];
      const segmentText = segment.join('. ');
      
      // Add definitions found in this segment
      const segmentDefs = definitions.filter(def => 
        segment.some(s => s.includes(def.slice(0, 30)))
      );
      segmentDefs.forEach(def => {
        slideContent.push({
          tag: '[Definition]',
          text: def.replace(/^(um|uh|so|well|like|you know),?\s*/gi, '').trim()
        });
      });
      
      // Add examples
      const segmentExamples = examples.filter(ex => 
        segment.some(s => s.includes(ex.slice(0, 30)))
      );
      segmentExamples.forEach(ex => {
        slideContent.push({
          tag: '[Example]',
          text: ex.replace(/^(um|uh|so|well|like|you know),?\s*/gi, '').trim()
        });
      });
      
      // Add data points
      const segmentData = dataPoints.filter(dp => 
        segment.some(s => s.includes(dp.slice(0, 20)))
      );
      segmentData.forEach(dp => {
        slideContent.push({
          tag: '[Data]',
          text: dp.replace(/^(um|uh|so|well|like|you know),?\s*/gi, '').trim()
        });
      });
      
      // If no specific content found, add core arguments
      if (slideContent.length === 0) {
        segment.slice(0, 2).forEach(sent => {
          if (sent.trim()) {
            slideContent.push({
              tag: '[Core Argument]',
              text: sent.replace(/^(um|uh|so|well|like|you know),?\s*/gi, '').trim()
            });
          }
        });
      }
      
      // Add remaining sentences as core arguments (max 1 more)
      const remaining = segment.filter(s => 
        !slideContent.some(c => c.text.includes(s.slice(0, 20)))
      );
      if (remaining.length > 0 && slideContent.length < 3) {
        slideContent.push({
          tag: '[Core Argument]',
          text: remaining[0].replace(/^(um|uh|so|well|like|you know),?\s*/gi, '').trim()
        });
      }
      
      slides.push({
        headline: generateHeadline(segment, index, topicWords),
        content: slideContent.slice(0, 4) // Max 4 items per slide
      });
    });
    
    // Add summary slide at the beginning
    const summarySlide = {
      headline: 'Document Overview',
      content: [
        { 
          tag: '[Data]', 
          text: `Analyzed ${wordCount} words across ${sentences.length} sentences` 
        },
        { 
          tag: '[Definition]', 
          text: `Key topics identified: ${topicWords.length > 0 ? topicWords.join(', ') : 'General discussion'}` 
        }
      ]
    };
    
    // Add key findings if we found specific types of content
    if (definitions.length > 0) {
      summarySlide.content.push({
        tag: '[Core Argument]',
        text: `Found ${definitions.length} definition(s) and ${examples.length} example(s) in your text`
      });
    }
    
    slides.unshift(summarySlide);
    
    // Filter out empty slides and ensure quality
    return slides.filter(slide => slide.content.length > 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const inputText = inputMode === 'text' ? textInput : urlInput;
    
    if (!inputText.trim()) {
      alert('Please enter some text or a URL to process.');
      return;
    }

    // Show loading state
    setIsProcessing(true);

    // Simulate AI processing delay (1.5 seconds)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Process the text and generate results
    const slides = processText(inputText);
    setResults(slides);
    setIsProcessing(false);
  };

  const handleCloseResults = () => {
    setResults(null);
  };

  return (
    <section id="input" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-charcoal mb-4">
            Begin Your Interpretation
          </h2>
          <p className="text-lg text-gray-600">
            Paste your text or provide a URL to transform chaos into clarity
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gray-50 rounded-2xl p-8 shadow-lg"
        >
          {/* Mode Toggle */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex rounded-lg border border-gray-300 p-1">
              <button
                onClick={() => setInputMode('text')}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  inputMode === 'text'
                    ? 'bg-deep-blue text-white shadow-sm'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                Paste Text
              </button>
              <button
                onClick={() => setInputMode('url')}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  inputMode === 'url'
                    ? 'bg-deep-blue text-white shadow-sm'
                    : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                Enter URL
              </button>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSubmit}>
            {inputMode === 'text' ? (
              <div className="mb-6">
                <label htmlFor="text-input" className="block text-sm font-medium text-gray-700 mb-2">
                  Your unstructured text
                </label>
                <textarea
                  id="text-input"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Paste your speech transcript, article, notes, or any unstructured text here...&#10;&#10;Example: Machine learning is a subset of artificial intelligence that enables computers to learn from data. For example, Netflix uses machine learning algorithms to recommend shows based on your viewing history. The technology requires large datasets, typically millions of data points. Companies like Amazon and Google also use it for personalization. What makes it powerful is its ability to improve over time."
                  className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent resize-none text-gray-700"
                />
              </div>
            ) : (
              <div className="mb-6">
                <label htmlFor="url-input" className="block text-sm font-medium text-gray-700 mb-2">
                  Website URL
                </label>
                <input
                  id="url-input"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://example.com/article"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-deep-blue focus:border-transparent text-gray-700"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full px-8 py-4 bg-deep-blue text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-all transform hover:scale-[1.02] shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
            >
              {isProcessing ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing Your Text...
                </>
              ) : (
                'Transform to Structure'
              )}
            </button>
          </form>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-6 text-sm text-gray-500"
        >
          Your text is processed securely. We don't store your content.
        </motion.p>
      </div>

      {/* Results Modal */}
      <ResultsDisplay slides={results} onClose={handleCloseResults} />
    </section>
  );
};

export default InputSection;

