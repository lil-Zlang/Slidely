import { motion } from 'framer-motion';
import { useState } from 'react';
import HeroSection from '../components/home/HeroSection';
import InputSection from '../components/home/InputSection';
import PhilosophySection from '../components/home/PhilosophySection';
import ThreeStepProcess from '../components/home/ThreeStepProcess';
import DifferentiatorSection from '../components/home/DifferentiatorSection';
import FinalOutcome from '../components/home/FinalOutcome';

/**
 * Home page - Main landing page with all key sections
 */
const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pt-20"
    >
      <HeroSection />
      <InputSection />
      <PhilosophySection />
      <ThreeStepProcess />
      <DifferentiatorSection />
      <FinalOutcome />
    </motion.div>
  );
};

export default Home;

