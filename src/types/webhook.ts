export interface CampaignFormData {
  businessName: string;
  businessType: string;
  location: string;
  phone: string;
  campaignGoal: string;
  offerDetails: string;
  budget?: string;
  targetAge?: string;
  targetGender?: string;
  targetInterests?: string[];
  targetLocation?: string;
  primaryColor?: string;
  secondaryColor?: string;
  style?: string;
  language?: string;
  logo?: FileList;
  // Pro features
  promptEnhancement?: string;
  autoPost?: boolean;
  selectedPlatforms?: string[];
}

export interface TargetAudience {
  age?: string;
  gender?: string;
  interests: string[];
  location: string;
}

export interface VisualPreferences {
  colors: string[];
  style?: string;
}

export interface CampaignGenerationPayload {
  action: 'generate_campaign';
  timestamp: string;
  data: {
    businessName: string;
    businessType: string;
    location: string;
    phone: string;
    campaignGoal: string;
    offerDetails: string;
    targetAudience: TargetAudience;
    visualPreferences: VisualPreferences;
    language?: string;
    promptEnhancement?: string;
    autoPost?: boolean;
    selectedPlatforms?: string[];
  };
  geminiPrompt: string;
  fluxPrompt: string;
  campaignId: string;
  callbackUrl: string;
  webhookSource: 'n8n-self-hosted';
}

export interface CampaignResponse {
  success: boolean;
  caption: string;
  hashtags: string[];
  posterUrl: string;
  campaignId?: string;
  error?: string;
}

export interface CampaignApprovalPayload {
  action: 'approve_and_post';
  timestamp: string;
  campaignId: string;
  data: {
    caption: string;
    imageUrl: string;
    businessName: string;
    approved: boolean;
  };
}

export interface WebhookError {
  message: string;
  code: string;
  timestamp: string;
}