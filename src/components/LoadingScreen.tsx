import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Brain, 
  Palette, 
  CheckCircle,
  Loader,
  Zap,
  Target,
  MessageCircle
} from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
  businessName: string;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete, businessName }) => {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI Understanding Your Business",
      subtitle: "Analyzing Your Business",
      description: "Analyzing your brand, location, and target audience...",
      duration: 2500,
      funFact: "🎯 AI analyzing 50+ data points about your business..."
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Generating AI Copy",
      subtitle: "Creating Campaign Content",
      description: "Creating compelling campaign content...",
      duration: 3000,
      funFact: "✨ Generating copy optimized for your audience..."
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Designing Professional Poster",
      subtitle: "Designing Your Poster",
      description: "Crafting beautiful visuals optimized for your audience...",
      duration: 3500,
      funFact: "🎨 Creating visuals optimized for social media sharing..."
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Campaign Ready!",
      subtitle: "Campaign Complete!",
      description: "Your professional marketing campaign is ready...",
      duration: 1000,
      funFact: "🚀 Your campaign is ready to boost your business!"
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
          onComplete();
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-30"
            initial={{
              x: Math.random() * window.innerWidth,
              y: window.innerHeight + 100,
            }}
            animate={{
              y: -100,
              x: Math.random() * window.innerWidth,
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
              ease: "easeOut"
            }}
          />
        ))}
        
        {/* Geometric shapes */}
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 right-20 w-32 h-32 border-2 border-blue-200 rounded-full opacity-20"
        />
        
        <motion.div
          animate={{
            rotate: -360,
            scale: [1, 0.9, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 left-20 w-24 h-24 border-2 border-purple-200 rounded-lg opacity-20"
        />
      </div>

      <div className="max-w-md w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center border border-white/20"
        >
          {/* Logo */}
          <div className="flex items-center justify-center space-x-2 mb-8">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ADMINT
            </span>
          </div>

          {/* Business Name */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-6"
          >
            <p className="text-sm text-gray-600 mb-1">Creating campaign for</p>
            <h2 className="text-xl font-bold text-gray-900">{businessName}</h2>
          </motion.div>

          {/* Current Step Animation */}
          <div className="mb-8">
            <motion.div
              key={currentStep}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white mb-4 relative">
                {currentStep < 3 ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Loader className="w-8 h-8" />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    {currentStepData.icon}
                  </motion.div>
                )}
                
                {/* Pulse effect */}
                <motion.div
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {currentStepData.title}
              </h3>
              <p className="text-sm font-medium text-blue-600 mb-2">
                {currentStepData.subtitle}
              </p>
              <p className="text-sm text-gray-600">
                {currentStepData.description}
              </p>
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <motion.div
                className="h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full relative"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              >
                {/* Shimmer effect */}
                <motion.div
                  animate={{ x: [-100, 200] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                  style={{ width: '100px' }}
                />
              </motion.div>
            </div>
          </div>

          {/* Step Indicators */}
          <div className="flex justify-center space-x-2 mb-6">
            {steps.map((_, index) => (
              <motion.div
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index <= currentStep
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500'
                    : 'bg-gray-200'
                }`}
                animate={index === currentStep ? { scale: [1, 1.2, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              />
            ))}
          </div>

          {/* Fun Facts */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-100"
          >
            <p className="text-sm text-blue-700 font-medium">
              {currentStepData.funFact}
            </p>
          </motion.div>

          {/* Additional Context */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="mt-4 text-xs text-gray-500"
          >
            {progress < 25 && "🎯 Analyzing your business type and local market..."}
            {progress >= 25 && progress < 50 && "✨ Creating content that converts..."}
            {progress >= 50 && progress < 75 && "🎨 Designing poster optimized for mobile sharing..."}
            {progress >= 75 && "🚀 Finalizing your professional campaign..."}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingScreen;