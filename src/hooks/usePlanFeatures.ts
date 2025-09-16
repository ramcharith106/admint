import { useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PLAN_FEATURES, UserPlan, UserUsage } from '../types/user';

export const usePlanFeatures = () => {
  const { user } = useAuth();

  const currentPlan = useMemo((): UserPlan => {
    const planId = user?.plan || 'free';
    return PLAN_FEATURES[planId] || PLAN_FEATURES.free;
  }, [user?.plan]);

  const hasFeature = (feature: keyof UserPlan['features']): boolean => {
    return Boolean(currentPlan.features[feature]);
  };

  const canUseFeature = (feature: keyof UserPlan['features'], usage?: UserUsage): boolean => {
    const hasAccess = hasFeature(feature);
    
    if (!hasAccess) return false;
    
    // Check usage limits for specific features
    if (feature === 'aiGeneration' && usage) {
      return usage.campaignsUsed < currentPlan.limits.campaigns;
    }
    
    return true;
  };

  const getUsagePercentage = (used: number, limit: number): number => {
    return Math.min((used / limit) * 100, 100);
  };

  const isAtLimit = (used: number, limit: number): boolean => {
    return used >= limit;
  };

  const getRemainingUsage = (used: number, limit: number): number => {
    return Math.max(limit - used, 0);
  };

  // Debug logging to check plan detection
  console.log('🔍 Plan Detection Debug:', {
    userPlan: user?.plan,
    currentPlan: currentPlan.name,
    hasAI: hasFeature('aiGeneration'),
    hasAnalytics: hasFeature('analytics'),
    isPro: user?.plan === 'pro',
    isEnterprise: user?.plan === 'enterprise',
    isFree: !user?.plan || user?.plan === 'free'
  });

  return {
    currentPlan,
    hasFeature,
    canUseFeature,
    getUsagePercentage,
    isAtLimit,
    getRemainingUsage,
    isPro: user?.plan === 'pro',
    isEnterprise: user?.plan === 'enterprise',
    isFree: !user?.plan || user?.plan === 'free',
  };
};