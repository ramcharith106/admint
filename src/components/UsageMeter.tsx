import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle } from 'lucide-react';

interface UsageMeterProps {
  label: string;
  used: number;
  limit: number;
  unit?: string;
  showPercentage?: boolean;
  warningThreshold?: number;
  className?: string;
}

const UsageMeter: React.FC<UsageMeterProps> = ({
  label,
  used,
  limit,
  unit = '',
  showPercentage = true,
  warningThreshold = 80,
  className = ''
}) => {
  const percentage = Math.min((used / limit) * 100, 100);
  const isAtLimit = used >= limit;
  const isNearLimit = percentage >= warningThreshold;
  const remaining = Math.max(limit - used, 0);

  const getColor = () => {
    if (isAtLimit) return 'bg-red-500';
    if (isNearLimit) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getTextColor = () => {
    if (isAtLimit) return 'text-red-700';
    if (isNearLimit) return 'text-yellow-700';
    return 'text-green-700';
  };

  const getIcon = () => {
    if (isAtLimit || isNearLimit) {
      return <AlertTriangle className="w-4 h-4" />;
    }
    return <CheckCircle className="w-4 h-4" />;
  };

  return (
    <div className={`bg-white rounded-lg p-4 border ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-2">
          <div className={getTextColor()}>{getIcon()}</div>
          <span className="font-medium text-gray-900">{label}</span>
        </div>
        <div className="text-right">
          <span className="text-sm font-semibold text-gray-900">
            {used} / {limit} {unit}
          </span>
          {showPercentage && (
            <div className="text-xs text-gray-500">
              {percentage.toFixed(0)}% used
            </div>
          )}
        </div>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
        <motion.div
          className={`h-2 rounded-full ${getColor()}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      <div className="flex justify-between text-xs text-gray-600">
        <span>{remaining} remaining</span>
        {isAtLimit && (
          <span className="text-red-600 font-medium">Limit reached</span>
        )}
        {isNearLimit && !isAtLimit && (
          <span className="text-yellow-600 font-medium">Near limit</span>
        )}
      </div>
    </div>
  );
};

export default UsageMeter;