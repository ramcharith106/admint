import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  ArrowRight, 
  Sparkles, 
  Building, 
  Target, 
  Palette,
  Upload,
  MapPin,
  Phone,
  DollarSign,
  Zap,
  Crown,
  Lock,
  Star,
  BarChart3
} from 'lucide-react';
import { CampaignFormData, CampaignResponse } from '../types/webhook';
import { sendToAdmintWebhook } from '../services/webhookService';
import LoadingScreen from '../components/LoadingScreen';
import ResultsPreview from '../components/ResultsPreview';
import UpgradePrompt from '../components/UpgradePrompt';
import UsageMeter from '../components/UsageMeter';
import PlanBadge from '../components/PlanBadge';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { usePlanFeatures } from '../hooks/usePlanFeatures';
import LanguageSelector from '../components/LanguageSelector';

const TieredCampaignWizard = () => {
  const [currentStep, setCurrentStep] = useState(0); // 0 = plan selection, 1-4 = form steps
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [campaignResult, setCampaignResult] = useState<CampaignResponse | null>(null);
  const [showResults, setShowResults] = useState(false);
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);
  const [selectedFlow, setSelectedFlow] = useState<'ai' | 'manual' | null>(null);

  const { selectedLanguage, t } = useLanguage();
  const { user } = useAuth();
  const { currentPlan, hasFeature, canUseFeature, isFree, isPro } = usePlanFeatures();
  const navigate = useNavigate();
  
  const { register, handleSubmit, watch, formState: { errors } } = useForm<CampaignFormData>();

  // Mock usage data - in real app, this would come from API
  const mockUsage = {
    campaignsUsed: isFree ? 2 : isPro ? 8 : 15,
    templatesUsed: isFree ? 3 : isPro ? 12 : 25,
    exportsUsed: isFree ? 7 : isPro ? 35 : 80,
    resetDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
  };

  const businessTypes = [
    'tea-coffee-stall',
    'fast-food-center',
    'salon-beauty-parlour',
    'mobile-accessories-shop',
    'grocery-store',
    'clothing-boutique',
    'footwear-store',
    'stationery-xerox-shop',
    'tiffin-service',
    'tailoring-stitching-services',
    'home-decor-furnishing-shop',
    'electronics-appliance-store',
    'mobile-repair-center',
    'fitness-studio',
    'coaching-center',
    'gift-fancy-store',
    'pet-shop',
    'organic-ayurvedic-product-shop',
    'street-food-cart',
    'automobile-workshop',
    'medical-clinic-pharmacy',
    'dental-clinic',
    'optical-store',
    'jewelry-shop',
    'hardware-tools-shop',
    'paint-hardware-store',
    'cycle-repair-shop',
    'laundry-dry-cleaning',
    'photo-studio',
    'travel-agency',
    'real-estate-agent',
    'insurance-agent',
    'computer-training-center',
    'music-dance-classes',
    'art-craft-classes',
    'yoga-meditation-center',
    'spa-massage-center',
    'barber-shop',
    'flower-shop',
    'book-stationery-store',
    'mobile-recharge-center',
    'internet-cafe',
    'printing-services',
    'courier-services',
    'taxi-cab-services',
    'auto-rickshaw-services',
    'catering-services',
    'event-management',
    'wedding-planning',
    'interior-design-services',
    'construction-contractor',
    'plumbing-services',
    'electrical-services',
    'ac-repair-services',
    'pest-control-services',
    'security-services',
    'housekeeping-services',
    'packers-movers',
    'water-purifier-services',
    'solar-panel-services',
    'cable-tv-services',
    'internet-broadband-services'
  ];

  const campaignGoals = [
    { id: 'increase-sales', labelKey: 'increaseSales', descKey: 'increaseSalesDesc' },
    { id: 'brand-awareness', labelKey: 'brandAwareness', descKey: 'brandAwarenessDesc' },
    { id: 'customer-footfall', labelKey: 'customerFootfall', descKey: 'customerFootfallDesc' },
    { id: 'new-launch', labelKey: 'newProductLaunch', descKey: 'newProductLaunchDesc' },
    { id: 'festival-offer', labelKey: 'festivalOffers', descKey: 'festivalOffersDesc' }
  ];

  const budgetRanges = [
    '₹1,000 - ₹5,000',
    '₹5,000 - ₹10,000', 
    '₹10,000 - ₹25,000',
    '₹25,000 - ₹50,000',
    '₹50,000+'
  ];

  const interests = [
    'food-dining',
    'fashion-style', 
    'health-fitness',
    'technology-mobile',
    'home-family',
    'education-career',
    'entertainment-movies',
    'travel-local',
    'shopping-deals',
    'festivals-culture',
    'business-services',
    'beauty-wellness'
  ];

  const designStyles = [
    { id: 'modern', labelKey: 'modernClean', descKey: 'modernCleanDesc', emoji: '✨' },
    { id: 'vibrant', labelKey: 'vibrantColorful', descKey: 'vibrantColorfulDesc', emoji: '🌈' },
    { id: 'traditional', labelKey: 'traditionalIndian', descKey: 'traditionalIndianDesc', emoji: '🕉️' },
    { id: 'festival', labelKey: 'festivalSpecial', descKey: 'festivalSpecialDesc', emoji: '🎉' }
  ];

  const ageGroups = [
    { value: '18-25', labelKey: 'age18to25' },
    { value: '26-35', labelKey: 'age26to35' },
    { value: '36-45', labelKey: 'age36to45' },
    { value: '46-55', labelKey: 'age46to55' },
    { value: '55+', labelKey: 'age55plus' },
    { value: 'all', labelKey: 'allAges' }
  ];

  const genderOptions = [
    { value: 'male', labelKey: 'male' },
    { value: 'female', labelKey: 'female' },
    { value: 'all', labelKey: 'allGenders' }
  ];

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleAIGeneration = () => {
    console.log('🔍 AI Generation Check:', {
      hasFeature: hasFeature('aiGeneration'),
      canUse: canUseFeature('aiGeneration', mockUsage),
      userPlan: user?.plan,
      isPro,
      isFree
    });

    if (!hasFeature('aiGeneration')) {
      console.log('❌ No AI feature access, showing upgrade prompt');
      setShowUpgradePrompt(true);
      return;
    }

    if (!canUseFeature('aiGeneration', mockUsage)) {
      console.log('❌ Usage limit reached, showing upgrade prompt');
      setShowUpgradePrompt(true);
      return;
    }

    console.log('✅ Redirecting to Pro Campaign Wizard');
    // Redirect Pro users to the dedicated Pro interface
    navigate('/create-campaign-pro');
  };

  const handleManualCreation = () => {
    setSelectedFlow('manual');
    setCurrentStep(1);
  };

  const onSubmit = async (data: CampaignFormData) => {
    const formDataWithInterests = {
      ...data,
      targetInterests: selectedInterests,
      language: selectedLanguage
    };
    
    localStorage.setItem('campaignData', JSON.stringify(formDataWithInterests));
    
    if (selectedFlow === 'ai' && hasFeature('aiGeneration')) {
      setIsGenerating(true);
      try {
        const result = await webhookService.generateCampaign(formDataWithInterests);
        setCampaignResult(result);
      } catch (error) {
        console.error('Campaign generation failed:', error);
      }
    } else {
      // For free users or manual creation, go to basic results
      navigate('/results');
    }
  };

  const handleLoadingComplete = () => {
    setIsGenerating(false);
    setShowResults(true);
  };

  const handleCreateNew = () => {
    setCurrentStep(0);
    setSelectedInterests([]);
    setCampaignResult(null);
    setShowResults(false);
    setIsGenerating(false);
    setSelectedFlow(null);
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else if (currentStep === 1) {
      setCurrentStep(0); // Go back to plan selection
      setSelectedFlow(null);
    }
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

  const StepIndicator = () => {
    if (currentStep === 0) return null;
    
    return (
      <div className="flex items-center justify-center mb-8">
        {[1, 2, 3, 4].map((step) => (
          <div key={step} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
              step === currentStep 
                ? 'bg-blue-500 text-white' 
                : step < currentStep 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-200 text-gray-500'
            }`}>
              {step}
            </div>
            {step < 4 && (
              <div className={`w-12 h-1 mx-2 transition-colors ${
                step < currentStep ? 'bg-green-500' : 'bg-gray-200'
              }`} />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Upgrade Prompt Modal */}
      {showUpgradePrompt && (
        <UpgradePrompt
          feature="AI Campaign Generation"
          description="Unlock powerful AI features to create professional campaigns in seconds"
          onClose={() => setShowUpgradePrompt(false)}
          variant="modal"
        />
      )}

      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <span className="text-gray-600">{t.backToHome}</span>
            </Link>
            
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <PlanBadge plan={user?.plan || 'free'} />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  ADMINT
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar - Plan Info & Usage */}
          <div className="lg:col-span-1 space-y-6">
            {/* Current Plan */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-white/50">
              <div className="text-center mb-4">
                <PlanBadge plan={user?.plan || 'free'} size="lg" />
                <h3 className="text-lg font-bold text-gray-900 mt-2">
                  {currentPlan.name} Plan
                </h3>
              </div>

              {/* Usage Meters */}
              <div className="space-y-4">
                <UsageMeter
                  label="Campaigns"
                  used={mockUsage.campaignsUsed}
                  limit={currentPlan.limits.campaigns}
                  unit="campaigns"
                />
                
                {hasFeature('analytics') && (
                  <UsageMeter
                    label="Exports"
                    used={mockUsage.exportsUsed}
                    limit={currentPlan.limits.exports}
                    unit="exports"
                  />
                )}
              </div>

              {/* Upgrade CTA for Free Users */}
              {isFree && (
                <div className="mt-6 p-4 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg text-white text-center">
                  <Crown className="w-8 h-8 mx-auto mb-2" />
                  <h4 className="font-semibold mb-1">Unlock AI Power</h4>
                  <p className="text-sm opacity-90 mb-3">
                    Get 25 AI campaigns, analytics & more
                  </p>
                  <Link
                    to="/pricing"
                    className="block w-full bg-white text-orange-500 py-2 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Upgrade to Pro
                  </Link>
                </div>
              )}
            </div>

            {/* Feature Highlights */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-white/50">
              <h4 className="font-semibold text-gray-900 mb-4">Available Features</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${hasFeature('aiGeneration') ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span className={`text-sm ${hasFeature('aiGeneration') ? 'text-gray-900' : 'text-gray-500'}`}>
                    AI Campaign Generation
                  </span>
                  {!hasFeature('aiGeneration') && <Lock className="w-3 h-3 text-gray-400" />}
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${hasFeature('analytics') ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span className={`text-sm ${hasFeature('analytics') ? 'text-gray-900' : 'text-gray-500'}`}>
                    Advanced Analytics
                  </span>
                  {!hasFeature('analytics') && <Lock className="w-3 h-3 text-gray-400" />}
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${hasFeature('hdQuality') ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span className={`text-sm ${hasFeature('hdQuality') ? 'text-gray-900' : 'text-gray-500'}`}>
                    HD Quality Exports
                  </span>
                  {!hasFeature('hdQuality') && <Lock className="w-3 h-3 text-gray-400" />}
                </div>
                
                <div className="flex items-center space-x-3">
                  <div className={`w-2 h-2 rounded-full ${hasFeature('noWatermark') ? 'bg-green-500' : 'bg-gray-300'}`} />
                  <span className={`text-sm ${hasFeature('noWatermark') ? 'text-gray-900' : 'text-gray-500'}`}>
                    No Watermark
                  </span>
                  {!hasFeature('noWatermark') && <Lock className="w-3 h-3 text-gray-400" />}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <StepIndicator />

            {/* Step 0: Plan Selection */}
            {currentStep === 0 && (
              <div className="space-y-8">
                <div className="text-center">
                  <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    Create Your Marketing Campaign
                  </h1>
                  <p className="text-gray-600 mb-8">
                    Choose how you'd like to create your campaign
                  </p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* AI Generation Option */}
                  <motion.div
                    whileHover={{ scale: hasFeature('aiGeneration') ? 1.02 : 1 }}
                    className={`relative p-6 rounded-xl border-2 transition-all ${
                      hasFeature('aiGeneration')
                        ? 'border-orange-200 bg-gradient-to-br from-orange-50 to-red-50 cursor-pointer hover:border-orange-300'
                        : 'border-gray-200 bg-gray-50 opacity-75'
                    }`}
                    onClick={hasFeature('aiGeneration') ? handleAIGeneration : () => setShowUpgradePrompt(true)}
                  >
                    {!hasFeature('aiGeneration') && (
                      <div className="absolute top-4 right-4">
                        <Crown className="w-6 h-6 text-orange-500" />
                      </div>
                    )}
                    
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        hasFeature('aiGeneration') 
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white' 
                          : 'bg-gray-200 text-gray-400'
                      }`}>
                        <Zap className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">AI-Powered Campaign</h3>
                        <p className="text-sm text-gray-600">Let AI create everything for you</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-orange-500" />
                        <span>Professional copy in your language</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-orange-500" />
                        <span>Custom poster design</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-orange-500" />
                        <span>Optimized for your audience</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-orange-500" />
                        <span>Ready in under 2 minutes</span>
                      </div>
                    </div>

                    {hasFeature('aiGeneration') ? (
                      <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition-colors flex items-center justify-center space-x-2">
                        <Zap className="w-5 h-5" />
                        <span>Generate with AI</span>
                      </button>
                    ) : (
                      <button 
                        onClick={() => setShowUpgradePrompt(true)}
                        className="w-full bg-gray-300 text-gray-600 py-3 px-6 rounded-lg font-semibold flex items-center justify-center space-x-2"
                      >
                        <Lock className="w-5 h-5" />
                        <span>Upgrade to Unlock</span>
                      </button>
                    )}
                  </motion.div>

                  {/* Manual Creation Option */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-6 rounded-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-purple-50 cursor-pointer hover:border-blue-300 transition-all"
                    onClick={handleManualCreation}
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg flex items-center justify-center">
                        <Building className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">Manual Campaign</h3>
                        <p className="text-sm text-gray-600">Create step-by-step with guidance</p>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-blue-500" />
                        <span>Full control over content</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-blue-500" />
                        <span>Step-by-step guidance</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-blue-500" />
                        <span>Basic templates included</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="w-4 h-4 text-blue-500" />
                        <span>Available on all plans</span>
                      </div>
                    </div>

                    <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-colors flex items-center justify-center space-x-2">
                      <Building className="w-5 h-5" />
                      <span>Create Manually</span>
                    </button>
                  </motion.div>
                </div>

                {/* Feature Comparison for Free Users */}
                {isFree && (
                  <div className="mt-8">
                    <UpgradePrompt
                      feature="AI Campaign Generation"
                      description="Create professional campaigns 10x faster with AI-powered content generation and design"
                      variant="banner"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Steps 1-4: Form Steps (Manual Creation Only) */}
            {currentStep > 0 && selectedFlow === 'manual' && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                <AnimatePresence mode="wait">
                  {currentStep === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50"
                    >
                      <div className="text-center mb-8">
                        <Building className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900">{t.tellUsAboutBusiness}</h2>
                        <p className="text-gray-600">{t.letsStartBasics}</p>
                        <div className="mt-2 inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                          <Building className="w-4 h-4" />
                          <span>Manual Creation Mode</span>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.businessName} *
                          </label>
                          <input
                            type="text"
                            {...register('businessName', { required: t.businessNameRequired })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder={t.businessNamePlaceholder}
                          />
                          {errors.businessName && (
                            <p className="text-red-500 text-sm mt-1">{errors.businessName.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.businessType} *
                          </label>
                          <select
                            {...register('businessType', { required: t.businessTypeRequired })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">{t.selectBusinessType}</option>
                            {businessTypes.map((type) => (
                              <option key={type} value={type}>
                                {type.split('-').map(word => 
                                  word.charAt(0).toUpperCase() + word.slice(1)
                                ).join(' ')}
                              </option>
                            ))}
                          </select>
                          {errors.businessType && (
                            <p className="text-red-500 text-sm mt-1">{errors.businessType.message}</p>
                          )}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <MapPin className="w-4 h-4 inline mr-1" />
                              {t.location} *
                            </label>
                            <input
                              type="text"
                              {...register('location', { required: t.locationRequired })}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={t.locationPlaceholder}
                            />
                            {errors.location && (
                              <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              <Phone className="w-4 h-4 inline mr-1" />
                              {t.phoneNumber} *
                            </label>
                            <input
                              type="tel"
                              {...register('phone', { required: t.phoneNumberRequired })}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder={t.phonePlaceholder}
                            />
                            {errors.phone && (
                              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50"
                    >
                      <div className="text-center mb-8">
                        <Target className="w-12 h-12 text-purple-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900">{t.campaignGoalsBudget}</h2>
                        <p className="text-gray-600">{t.whatToAchieve}</p>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-4">
                            {t.campaignGoal} *
                          </label>
                          <div className="grid md:grid-cols-2 gap-4">
                            {campaignGoals.map((goal) => (
                              <label key={goal.id} className="cursor-pointer">
                                <input
                                  type="radio"
                                  value={goal.id}
                                  {...register('campaignGoal', { required: t.campaignGoalRequired })}
                                  className="sr-only"
                                />
                                <div className={`p-4 border-2 rounded-lg transition-all ${
                                  watch('campaignGoal') === goal.id
                                    ? 'border-blue-500 bg-blue-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}>
                                  <h3 className="font-semibold text-gray-900">{goal.labelKey}</h3>
                                  <p className="text-sm text-gray-600">{goal.descKey}</p>
                                </div>
                              </label>
                            ))}
                          </div>
                          {errors.campaignGoal && (
                            <p className="text-red-500 text-sm mt-1">{errors.campaignGoal.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.offerDetails} *
                          </label>
                          <textarea
                            {...register('offerDetails', { required: t.offerDetailsRequired })}
                            rows={4}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder={t.offerDetailsPlaceholder}
                          />
                          {errors.offerDetails && (
                            <p className="text-red-500 text-sm mt-1">{errors.offerDetails.message}</p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <DollarSign className="w-4 h-4 inline mr-1" />
                            {t.budgetRange} *
                          </label>
                          <select
                            {...register('budget', { required: t.budgetRangeRequired })}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">{t.selectBudgetRange}</option>
                            {budgetRanges.map((range) => (
                              <option key={range} value={range}>{range}</option>
                            ))}
                          </select>
                          {errors.budget && (
                            <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50"
                    >
                      <div className="text-center mb-8">
                        <Target className="w-12 h-12 text-green-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900">{t.targetAudience}</h2>
                        <p className="text-gray-600">{t.idealCustomers}</p>
                      </div>

                      <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t.ageGroup} *
                            </label>
                            <select
                              {...register('targetAge', { required: t.ageGroupRequired })}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="">{t.selectAgeGroup}</option>
                              {ageGroups.map((age) => (
                                <option key={age.value} value={age.value}>
                                  {age.labelKey}
                                </option>
                              ))}
                            </select>
                            {errors.targetAge && (
                              <p className="text-red-500 text-sm mt-1">{errors.targetAge.message}</p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t.gender} *
                            </label>
                            <select
                              {...register('targetGender', { required: t.genderRequired })}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            >
                              <option value="">{t.selectGender}</option>
                              {genderOptions.map((gender) => (
                                <option key={gender.value} value={gender.value}>
                                  {gender.labelKey}
                                </option>
                              ))}
                            </select>
                            {errors.targetGender && (
                              <p className="text-red-500 text-sm mt-1">{errors.targetGender.message}</p>
                            )}
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            {t.targetLocation}
                          </label>
                          <input
                            type="text"
                            {...register('targetLocation')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder={t.targetLocationPlaceholder}
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-4">
                            {t.interests} ({t.interestsDesc})
                          </label>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                            {interests.map((interest) => (
                              <button
                                key={interest}
                                type="button"
                                onClick={() => handleInterestToggle(interest)}
                                className={`p-3 text-sm rounded-lg border-2 transition-all ${
                                  selectedInterests.includes(interest)
                                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                              >
                                {interest.split('-').map(word => 
                                  word.charAt(0).toUpperCase() + word.slice(1)
                                ).join(' & ')}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {currentStep === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -50 }}
                      className="bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-sm border border-white/50"
                    >
                      <div className="text-center mb-8">
                        <Palette className="w-12 h-12 text-pink-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-900">{t.visualPreferences}</h2>
                        <p className="text-gray-600">{t.makeUniquelyYours}</p>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-4">
                            {t.designStyle} *
                          </label>
                          <div className="grid md:grid-cols-2 gap-4">
                            {designStyles.map((style) => (
                              <label key={style.id} className="cursor-pointer">
                                <input
                                  type="radio"
                                  value={style.id}
                                  {...register('style', { required: t.designStyleRequired })}
                                  className="sr-only"
                                />
                                <div className={`p-4 border-2 rounded-lg transition-all ${
                                  watch('style') === style.id
                                    ? 'border-purple-500 bg-purple-50'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}>
                                  <div className="flex items-center space-x-2 mb-2">
                                    <span className="text-2xl">{style.emoji}</span>
                                    <h3 className="font-semibold text-gray-900">{style.labelKey}</h3>
                                  </div>
                                  <p className="text-sm text-gray-600">{style.descKey}</p>
                                </div>
                              </label>
                            ))}
                          </div>
                          {errors.style && (
                            <p className="text-red-500 text-sm mt-1">{errors.style.message}</p>
                          )}
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t.primaryColor}
                            </label>
                            <input
                              type="color"
                              {...register('primaryColor')}
                              className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                              defaultValue="#3B82F6"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              {t.secondaryColor}
                            </label>
                            <input
                              type="color"
                              {...register('secondaryColor')}
                              className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                              defaultValue="#8B5CF6"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            <Upload className="w-4 h-4 inline mr-1" />
                            {t.uploadLogo} (Optional)
                          </label>
                          <input
                            type="file"
                            {...register('logo')}
                            accept="image/*"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                          <p className="text-sm text-gray-500 mt-1">
                            {t.uploadLogoDesc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex justify-between items-center pt-6">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors text-gray-700 hover:bg-white/50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{t.previous}</span>
                  </button>

                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-600 transition-colors"
                    >
                      <span>{t.next}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="flex items-center space-x-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-3 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-colors"
                    >
                      <Building className="w-4 h-4" />
                      <span>Create Campaign</span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TieredCampaignWizard;