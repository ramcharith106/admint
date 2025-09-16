export interface UserPlan {
  id: string;
  name: string;
  features: {
    campaignsPerMonth: number;
    aiGeneration: boolean;
    premiumTemplates: boolean;
    analytics: boolean;
    abTesting: boolean;
    customBranding: boolean;
    prioritySupport: boolean;
    apiAccess: boolean;
    teamMembers: number;
    hdQuality: boolean;
    noWatermark: boolean;
    autoInstagramPost: boolean;
  };
  limits: {
    campaigns: number;
    templates: number;
    exports: number;
  };
}

export const PLAN_FEATURES: Record<string, UserPlan> = {
  free: {
    id: 'free',
    name: 'Free',
    features: {
      campaignsPerMonth: 3,
      aiGeneration: true,             // ✅ Basic AI prompt access
      premiumTemplates: false,
      analytics: false,
      abTesting: false,
      customBranding: false,
      prioritySupport: false,
      apiAccess: false,
      teamMembers: 1,
      hdQuality: false,
      noWatermark: false,             // 🚫 Watermark added for Free users
      autoInstagramPost: false,       // 🚫 No auto-posting for Free users
    },
    limits: {
      campaigns: 3,
      templates: 5,
      exports: 10,
    },
  },
  pro: {
    id: 'pro',
    name: 'Pro',
    features: {
      campaignsPerMonth: 10,
      aiGeneration: true,             // ✅ Advanced prompt access
      premiumTemplates: true,
      analytics: true,
      abTesting: true,
      customBranding: true,
      prioritySupport: true,
      apiAccess: true,
      teamMembers: 3,
      hdQuality: true,
      noWatermark: true,              // ✅ No watermark
      autoInstagramPost: true,        // ✅ Direct IG posting via N8N
    },
    limits: {
      campaigns: 10,
      templates: 50,
      exports: 100,
    },
  },
};
