import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Sparkles, 
  Zap,
  Crown,
  Star,
  BarChart3,
  Target,
  Wand2,
  Send,
  Instagram,
  MessageCircle,
  TrendingUp,
  Brain,
  Palette,
  CheckCircle,
  RefreshCw,
  Settings,
  Eye,
  ThumbsUp
} from 'lucide-react';
import { CampaignFormData, CampaignResponse } from '../types/webhook';
import LoadingScreen from '../components/LoadingScreen';
import ResultsPreview from '../components/ResultsPreview';
import PlanBadge from '../components/PlanBadge';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { usePlanFeatures } from '../hooks/usePlanFeatures';
import LanguageSelector from '../components/LanguageSelector';

const ProCampaignWizard = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaignResult, setCampaignResult] = useState<CampaignResponse | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [promptEnhancement, setPromptEnhancement] = useState('');
  const [autoPost, setAutoPost] = useState(false);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['instagram']);
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);

  const { selectedLanguage, t } = useLanguage();
  const { user } = useAuth();
  const { currentPlan, hasFeature, isPro, isEnterprise } = usePlanFeatures();
  const navigate = useNavigate();
  
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<CampaignFormData>();

  // AI Prompt Enhancement Suggestions
  const promptSuggestions = [
    "Make it more emotional and compelling",
    "Add urgency and scarcity elements",
    "Focus on local community benefits",
    "Emphasize quality and trust",
    "Include seasonal/festival themes",
    "Highlight unique selling points",
    "Add social proof elements",
    "Create FOMO (Fear of Missing Out)"
  ];

  // Auto-posting platforms
  const platforms = [
    { id: 'instagram', name: 'Instagram', icon: <Instagram className="w-5 h-5" />, color: 'text-pink-500' },
    { id: 'whatsapp', name: 'WhatsApp Business', icon: <MessageCircle className="w-5 h-5" />, color: 'text-green-500' },
    { id: 'facebook', name: 'Facebook', icon: <Star className="w-5 h-5" />, color: 'text-blue-500' }
  ];

  // Generate AI suggestions based on business type
  const generateAISuggestions = (businessType: string) => {
    const suggestions = {
      'tea-coffee-stall': [
        "Highlight the fresh morning brew experience",
        "Emphasize the community gathering aspect",
        "Focus on affordable daily comfort"
      ],
      'fast-food-center': [
        "Emphasize quick service and taste",
        "Highlight hygiene and fresh ingredients",
        "Focus on value for money"
      ],
      'salon-beauty-parlour': [
        "Emphasize transformation and confidence",
        "Highlight skilled professionals",
        "Focus on self-care and pampering"
      ]
    };
    
    return suggestions[businessType as keyof typeof suggestions] || [
      "Highlight your unique value proposition",
      "Emphasize customer satisfaction",
      "Focus on quality and reliability"
    ];
  };

  const handleBusinessTypeChange = (businessType: string) => {
    if (businessType) {
      const suggestions = generateAISuggestions(businessType);
      setAiSuggestions(suggestions);
    }
  };

  const handlePlatformToggle = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) 
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const enhancePrompt = (suggestion: string) => {
    setPromptEnhancement(prev => 
      prev ? `${prev}. ${suggestion}` : suggestion
    );
  };

  const onSubmit = async (data: CampaignFormData) => {
    const enhancedData = {
      ...data,
      language: selectedLanguage,
      promptEnhancement,
      autoPost,
      selectedPlatforms
    };
    
    localStorage.setItem('campaignData', JSON.stringify(enhancedData));
    
    setIsGenerating(true);
    
    try {
      const result = await webhookService.generateCampaign(enhancedData);
      setCampaignResult(result);
    } catch (error) {
      console.error('Campaign generation failed:', error);
    }
  };

  const handleLoadingComplete = () => {
    setIsGenerating(false);
    setShowResults(true);
  };

  const handleCreateNew = () => {
    setCampaignResult(null);
    setShowResults(false);
    setIsGenerating(false);
    setPromptEnhancement('');
    setAutoPost(false);
    setSelectedPlatforms(['instagram']);
    setAiSuggestions([]);
  };

  if (isGenerating) {
    return (
      <LoadingScreen 
        onComplete={handleLoadingComplete}
        businessName={watch('businessName') || 'Your Business'}
      />
    );
  }

  if (showResults && campaignResult) {
    return (
      <ResultsPreview
        campaignData={campaignResult}
        businessName={watch('businessName') || 'Your Business'}
        onCreateNew={handleCreateNew}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <span className="text-gray-600">Back to Home</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <PlanBadge plan={user?.plan || 'free'} />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  ADMINT PRO
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pro Features Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full mb-4">
            <Crown className="w-5 h-5" />
            <span className="font-semibold">AI-Powered Campaign Studio</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Create Professional Campaigns with AI
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced AI tools, prompt enhancement, and auto-posting for Pro users
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Business Information */}
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Business Information</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      {...register('businessName', { required: 'Business name is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter your business name"
                    />
                    {errors.businessName && (
                      <p className="text-red-500 text-sm mt-1">{errors.businessName.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Business Type *
                    </label>
                    <select
                      {...register('businessType', { 
                        required: 'Business type is required',
                        onChange: (e) => handleBusinessTypeChange(e.target.value)
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">Select business type</option>
                      <option value="tea-coffee-stall">Tea & Coffee Stall</option>
                      <option value="fast-food-center">Fast Food Center</option>
                      <option value="salon-beauty-parlour">Salon & Beauty Parlour</option>
                      <option value="mobile-accessories-shop">Mobile Accessories Shop</option>
                      <option value="grocery-store">Grocery Store</option>
                      <option value="clothing-boutique">Clothing Boutique</option>
                      <option value="footwear-store">Footwear Store</option>
                      <option value="tiffin-service">Tiffin Service</option>
                    </select>
                    {errors.businessType && (
                      <p className="text-red-500 text-sm mt-1">{errors.businessType.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      {...register('location', { required: 'Location is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="e.g., Mumbai, Maharashtra"
                    />
                    {errors.location && (
                      <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      {...register('phone', { required: 'Phone number is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="+91 98765 43210"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Campaign Details */}
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Campaign Details</h2>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Campaign Goal *
                    </label>
                    <select
                      {...register('campaignGoal', { required: 'Campaign goal is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">Select campaign goal</option>
                      <option value="increase-sales">Increase Sales</option>
                      <option value="brand-awareness">Brand Awareness</option>
                      <option value="customer-footfall">Customer Footfall</option>
                      <option value="new-launch">New Product Launch</option>
                      <option value="festival-offer">Festival Offers</option>
                    </select>
                    {errors.campaignGoal && (
                      <p className="text-red-500 text-sm mt-1">{errors.campaignGoal.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Offer Details *
                    </label>
                    <textarea
                      {...register('offerDetails', { required: 'Offer details are required' })}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Describe your special offer or promotion..."
                    />
                    {errors.offerDetails && (
                      <p className="text-red-500 text-sm mt-1">{errors.offerDetails.message}</p>
                    )}
                  </div>

                  {/* AI Prompt Enhancement */}
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
                    <div className="flex items-center space-x-2 mb-4">
                      <Brain className="w-5 h-5 text-purple-500" />
                      <h3 className="font-semibold text-gray-900">AI Prompt Enhancement</h3>
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full text-xs font-medium">PRO</span>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Additional Instructions for AI
                        </label>
                        <textarea
                          value={promptEnhancement}
                          onChange={(e) => setPromptEnhancement(e.target.value)}
                          rows={2}
                          className="w-full px-4 py-3 border border-purple-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="Tell AI how to enhance your campaign (e.g., make it more emotional, add urgency, focus on local community...)"
                        />
                      </div>

                      {/* Quick Enhancement Suggestions */}
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-2">Quick Enhancement Options:</p>
                        <div className="flex flex-wrap gap-2">
                          {promptSuggestions.map((suggestion, index) => (
                            <button
                              key={index}
                              type="button"
                              onClick={() => enhancePrompt(suggestion)}
                              className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full hover:bg-purple-200 transition-colors"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* AI Suggestions based on business type */}
                      {aiSuggestions.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-gray-700 mb-2">AI Suggestions for your business:</p>
                          <div className="space-y-2">
                            {aiSuggestions.map((suggestion, index) => (
                              <button
                                key={index}
                                type="button"
                                onClick={() => enhancePrompt(suggestion)}
                                className="w-full text-left text-sm bg-blue-50 text-blue-700 p-3 rounded-lg hover:bg-blue-100 transition-colors flex items-center space-x-2"
                              >
                                <Wand2 className="w-4 h-4" />
                                <span>{suggestion}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Auto-Posting Settings */}
              <div className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-red-500 rounded-lg flex items-center justify-center">
                    <Send className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Auto-Posting Settings</h2>
                  <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-sm font-medium">PRO</span>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="autoPost"
                      checked={autoPost}
                      onChange={(e) => setAutoPost(e.target.checked)}
                      className="w-4 h-4 text-purple-500 border-gray-300 rounded focus:ring-purple-500"
                    />
                    <label htmlFor="autoPost" className="text-sm font-medium text-gray-700">
                      Enable automatic posting after campaign generation
                    </label>
                  </div>

                  {autoPost && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-700 mb-3">Select platforms for auto-posting:</p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {platforms.map((platform) => (
                            <label
                              key={platform.id}
                              className={`cursor-pointer p-4 border-2 rounded-lg transition-all ${
                                selectedPlatforms.includes(platform.id)
                                  ? 'border-purple-500 bg-purple-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={selectedPlatforms.includes(platform.id)}
                                onChange={() => handlePlatformToggle(platform.id)}
                                className="sr-only"
                              />
                              <div className="flex items-center space-x-3">
                                <div className={platform.color}>
                                  {platform.icon}
                                </div>
                                <span className="font-medium text-gray-900">{platform.name}</span>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <div className="flex items-start space-x-2">
                          <Settings className="w-5 h-5 text-blue-500 mt-0.5" />
                          <div>
                            <p className="text-sm font-medium text-blue-900">Auto-Posting Setup Required</p>
                            <p className="text-sm text-blue-700 mt-1">
                              Connect your social media accounts in Settings to enable auto-posting functionality.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Generate Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-xl font-bold text-lg hover:from-purple-600 hover:to-pink-600 transition-colors flex items-center justify-center space-x-3 mx-auto"
                >
                  <Zap className="w-6 h-6" />
                  <span>Generate AI Campaign</span>
                  <Sparkles className="w-6 h-6" />
                </button>
              </div>
            </form>
          </div>

          {/* Pro Features Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Pro Features */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-white/50">
              <div className="text-center mb-4">
                <PlanBadge plan={user?.plan || 'free'} size="lg" />
                <h3 className="text-lg font-bold text-gray-900 mt-2">Pro Features Active</h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>AI Campaign Generation</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Prompt Enhancement</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Auto-Posting</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Advanced Analytics</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>HD Quality Exports</span>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No Watermarks</span>
                </div>
              </div>
            </div>

            {/* AI Tips */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200">
              <div className="flex items-center space-x-2 mb-4">
                <Brain className="w-5 h-5 text-purple-500" />
                <h3 className="font-semibold text-gray-900">AI Tips</h3>
              </div>
              
              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2"></div>
                  <p>Be specific about your target audience for better results</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2"></div>
                  <p>Use prompt enhancement to add emotional triggers</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2"></div>
                  <p>Include local context for better community connection</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2"></div>
                  <p>Auto-posting saves time and ensures consistency</p>
                </div>
              </div>
            </div>

            {/* Performance Preview */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-white/50">
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <h3 className="font-semibold text-gray-900">Expected Performance</h3>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Estimated Reach</span>
                  <span className="font-semibold text-green-600">2,500-5,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Engagement Rate</span>
                  <span className="font-semibold text-green-600">8.5%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Click-through Rate</span>
                  <span className="font-semibold text-green-600">3.2%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProCampaignWizard;