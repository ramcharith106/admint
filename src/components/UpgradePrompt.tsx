import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Crown, 
  Sparkles, 
  ArrowRight, 
  Zap, 
  Target, 
  BarChart3,
  X 
} from 'lucide-react';

interface UpgradePromptProps {
  feature: string;
  description: string;
  onClose?: () => void;
  variant?: 'modal' | 'banner' | 'card';
  className?: string;
}

const UpgradePrompt: React.FC<UpgradePromptProps> = ({ 
  feature, 
  description, 
  onClose,
  variant = 'card',
  className = ''
}) => {
  const proFeatures = [
    {
      icon: <Sparkles className="w-5 h-5" />,
      title: 'AI Campaign Generation',
      description: 'Let AI create professional campaigns instantly'
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: 'Advanced Targeting',
      description: 'Precise audience targeting and optimization'
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: 'Detailed Analytics',
      description: 'Track performance and optimize campaigns'
    }
  ];

  if (variant === 'modal') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 max-w-md w-full relative"
        >
          {onClose && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Upgrade to Pro</h3>
            <p className="text-gray-600">{description}</p>
          </div>

          <div className="space-y-3 mb-6">
            {proFeatures.map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className="text-orange-500">{item.icon}</div>
                <div>
                  <p className="font-medium text-gray-900">{item.title}</p>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/pricing"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-colors flex items-center justify-center space-x-2"
          >
            <Crown className="w-5 h-5" />
            <span>Upgrade Now</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  if (variant === 'banner') {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-gradient-to-r from-orange-500 to-red-500 text-white p-4 rounded-lg ${className}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Crown className="w-6 h-6" />
            <div>
              <p className="font-semibold">{feature} requires Pro</p>
              <p className="text-sm opacity-90">{description}</p>
            </div>
          </div>
          <Link
            to="/pricing"
            className="bg-white text-orange-500 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-1"
          >
            <span>Upgrade</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </motion.div>
    );
  }

  // Default card variant
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-200 rounded-xl p-6 ${className}`}
    >
      <div className="text-center">
        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Crown className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">Unlock {feature}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-700">
            <Zap className="w-4 h-4 text-orange-500" />
            <span>25 AI campaigns per month</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-700">
            <BarChart3 className="w-4 h-4 text-orange-500" />
            <span>Advanced analytics & insights</span>
          </div>
          <div className="flex items-center justify-center space-x-2 text-sm text-gray-700">
            <Target className="w-4 h-4 text-orange-500" />
            <span>Premium templates & HD quality</span>
          </div>
        </div>

        <Link
          to="/pricing"
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-colors flex items-center justify-center space-x-2"
        >
          <Crown className="w-5 h-5" />
          <span>Upgrade to Pro</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </motion.div>
  );
};

export default UpgradePrompt;