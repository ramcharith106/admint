import React from 'react';
import { Check, X, Crown, Star, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PLAN_FEATURES } from '../types/user';

interface FeatureComparisonProps {
  currentPlan: 'free' | 'pro' | 'enterprise';
  highlightUpgrade?: boolean;
}

const FeatureComparison: React.FC<FeatureComparisonProps> = ({ 
  currentPlan, 
  highlightUpgrade = true 
}) => {
  const features = [
    { key: 'campaignsPerMonth', label: 'Campaigns per month', type: 'number' },
    { key: 'aiGeneration', label: 'AI Campaign Generation', type: 'boolean' },
    { key: 'premiumTemplates', label: 'Premium Templates', type: 'boolean' },
    { key: 'analytics', label: 'Advanced Analytics', type: 'boolean' },
    { key: 'abTesting', label: 'A/B Testing', type: 'boolean' },
    { key: 'hdQuality', label: 'HD Quality Exports', type: 'boolean' },
    { key: 'noWatermark', label: 'No Watermark', type: 'boolean' },
    { key: 'prioritySupport', label: 'Priority Support', type: 'boolean' },
    { key: 'customBranding', label: 'Custom Branding', type: 'boolean' },
    { key: 'apiAccess', label: 'API Access', type: 'boolean' },
  ];

  const plans = ['free', 'pro', 'enterprise'] as const;

  const getPlanIcon = (plan: string) => {
    switch (plan) {
      case 'pro': return <Crown className="w-5 h-5" />;
      case 'enterprise': return <Star className="w-5 h-5" />;
      default: return <Gift className="w-5 h-5" />;
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'pro': return 'text-orange-600 bg-orange-100';
      case 'enterprise': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const renderFeatureValue = (plan: string, featureKey: string, type: string) => {
    const planData = PLAN_FEATURES[plan];
    const value = planData.features[featureKey as keyof typeof planData.features];

    if (type === 'boolean') {
      return value ? (
        <Check className="w-5 h-5 text-green-500" />
      ) : (
        <X className="w-5 h-5 text-gray-300" />
      );
    }

    if (type === 'number') {
      return <span className="font-semibold">{value}</span>;
    }

    return <span>{value}</span>;
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-2">Plan Comparison</h3>
        <p className="text-gray-600">Compare features across all plans</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">
                Features
              </th>
              {plans.map((plan) => (
                <th key={plan} className="px-6 py-4 text-center">
                  <div className="flex flex-col items-center space-y-2">
                    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full ${getPlanColor(plan)}`}>
                      {getPlanIcon(plan)}
                      <span className="font-semibold capitalize">{plan}</span>
                    </div>
                    {plan === currentPlan && (
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                        Current Plan
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {features.map((feature, index) => (
              <tr key={feature.key} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  {feature.label}
                </td>
                {plans.map((plan) => (
                  <td key={plan} className="px-6 py-4 text-center">
                    {renderFeatureValue(plan, feature.key, feature.type)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {highlightUpgrade && currentPlan !== 'enterprise' && (
        <div className="p-6 bg-gradient-to-r from-orange-50 to-red-50 border-t border-gray-200">
          <div className="text-center">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              Ready to unlock more features?
            </h4>
            <p className="text-gray-600 mb-4">
              Upgrade your plan to access advanced AI features and analytics
            </p>
            <Link
              to="/pricing"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-colors"
            >
              <Crown className="w-5 h-5" />
              <span>Upgrade Now</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeatureComparison;