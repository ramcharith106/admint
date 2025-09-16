import React from 'react';
import { Crown, Star, Gift } from 'lucide-react';

interface PlanBadgeProps {
  plan: 'free' | 'pro' | 'enterprise';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

const PlanBadge: React.FC<PlanBadgeProps> = ({ 
  plan, 
  size = 'md', 
  showIcon = true 
}) => {
  const getConfig = () => {
    switch (plan) {
      case 'pro':
        return {
          icon: <Crown className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />,
          label: 'Pro',
          className: 'bg-gradient-to-r from-orange-500 to-red-500 text-white'
        };
      case 'enterprise':
        return {
          icon: <Star className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />,
          label: 'Enterprise',
          className: 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white'
        };
      default:
        return {
          icon: <Gift className={`${size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'}`} />,
          label: 'Free',
          className: 'bg-gray-100 text-gray-700'
        };
    }
  };

  const config = getConfig();
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  return (
    <div className={`inline-flex items-center space-x-1 rounded-full font-semibold ${config.className} ${sizeClasses[size]}`}>
      {showIcon && config.icon}
      <span>{config.label}</span>
    </div>
  );
};

export default PlanBadge;