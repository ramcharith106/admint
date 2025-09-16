import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Brain, 
  Palette, 
  CheckCircle,
  Loader
} from 'lucide-react';

const ProcessingScreen = () => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "Analyzing Your Business",
      description: "Understanding your brand and target audience...",
      duration: 2000
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Generating AI Copy",
      description: "Creating compelling Hindi-English campaign copy...",
      duration: 2500
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Designing Your Poster",
      description: "Crafting beautiful visuals that match your brand...",
      duration: 3000
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Campaign Ready!",
      description: "Your professional campaign is ready to download...",
      duration: 1000
    }
  ];

  useEffect(() => {
    const totalDuration = steps.reduce((sum, step) => sum + step.duration, 0);
    let elapsed = 0;
    
    const interval = setInterval(() => {
      elapsed += 100;
      const newProgress = Math.min((elapsed / totalDuration) * 100, 100);
      setProgress(newProgress);

      // Update current step based on progress
      let stepProgress = 0;
      for (let i = 0; i < steps.length; i++) {
        stepProgress += (steps[i].duration / totalDuration) * 100;
        if (newProgress <= stepProgress) {
          setCurrentStep(i);
          break;
        }
      }

      if (newProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          navigate('/results');
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-xl p-8 text-center"
        >
          {/* Logo */}
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">ADMINT</span>
          </div>

          {/* Current Step Animation */}
          <div className="mb-8">
            <motion.div
              key={currentStep}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center text-white mb-4">
                {currentStep < 3 ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader className="w-8 h-8" />
                  </motion.div>
                ) : (
                  steps[currentStep].icon
                )}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {steps[currentStep].title}
              </h2>
              <p className="text-gray-600">
                {steps[currentStep].description}
              </p>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                className="h-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-center space-x-2">
            {steps.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index <= currentStep
                    ? 'bg-orange-500'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Encouraging Text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-6 p-4 bg-orange-50 rounded-lg"
          >
            <p className="text-sm text-orange-700">
              <strong>Did you know?</strong> Professional campaigns typically cost ₹10,000-50,000 to create. 
              You're getting the same quality in minutes!
            </p>
          </motion.div>

          {/* Fun Facts Rotation */}
          <motion.div
            key={Math.floor(progress / 25)}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 text-sm text-gray-500"
          >
            {progress < 25 && "🎯 AI analyzing 50+ data points about your business..."}
            {progress >= 25 && progress < 50 && "✨ Generating copy in Hindi-English mix..."}
            {progress >= 50 && progress < 75 && "🎨 Creating visuals optimized for WhatsApp..."}
            {progress >= 75 && "🚀 Your campaign is almost ready!"}
          </motion.div>
        </motion.div>

        {/* Background Animation */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-20"
              initial={{
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 100,
              }}
              animate={{
                y: -100,
                x: Math.random() * window.innerWidth,
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProcessingScreen;