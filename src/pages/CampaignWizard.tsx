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
  DollarSign
} from 'lucide-react';

interface FormData {
  businessName: string;
  businessType: string;
  location: string;
  phone: string;
  campaignGoal: string;
  offerDetails: string;
  budget: string;
  targetAge: string;
  targetGender: string;
  targetInterests: string[];
  targetLocation: string;
  primaryColor: string;
  secondaryColor: string;
  style: string;
  logo?: FileList;
}

const CampaignWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const navigate = useNavigate();
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>();

  const businessTypes = [
    'Restaurant & Food Service',
    'Retail & Fashion',
    'Beauty & Salon',
    'Fitness & Wellness',
    'Education & Coaching',
    'Home Services',
    'Healthcare',
    'Electronics & Gadgets',
    'Automotive',
    'Real Estate',
    'Travel & Tourism',
    'Other'
  ];

  const campaignGoals = [
    { id: 'awareness', label: 'Brand Awareness', desc: 'Get your business noticed' },
    { id: 'sales', label: 'Drive Sales', desc: 'Increase revenue and conversions' },
    { id: 'footfall', label: 'Store Visits', desc: 'Bring customers to your location' },
    { id: 'leads', label: 'Generate Leads', desc: 'Collect customer information' },
    { id: 'engagement', label: 'Social Engagement', desc: 'Build community and following' }
  ];

  const budgetRanges = [
    '₹1,000 - ₹5,000',
    '₹5,000 - ₹10,000',
    '₹10,000 - ₹25,000',
    '₹25,000 - ₹50,000',
    '₹50,000+'
  ];

  const interests = [
    'Food & Dining', 'Fashion & Style', 'Health & Fitness', 'Technology',
    'Travel', 'Entertainment', 'Sports', 'Education', 'Family & Parenting',
    'Home & Garden', 'Beauty & Cosmetics', 'Business & Finance'
  ];

  const designStyles = [
    { id: 'modern', label: 'Modern & Clean', desc: 'Minimalist professional look' },
    { id: 'vibrant', label: 'Vibrant & Colorful', desc: 'Eye-catching bright colors' },
    { id: 'traditional', label: 'Traditional Indian', desc: 'Cultural patterns and colors' },
    { id: 'elegant', label: 'Elegant & Premium', desc: 'Sophisticated luxury feel' }
  ];

  const handleInterestToggle = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const onSubmit = (data: FormData) => {
    const campaignData = {
      ...data,
      targetInterests: selectedInterests,
      timestamp: new Date().toISOString()
    };
    
    localStorage.setItem('campaignData', JSON.stringify(campaignData));
    navigate('/processing');
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const StepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
            step === currentStep 
              ? 'bg-orange-500 text-white' 
              : step < currentStep 
                ? 'bg-green-500 text-white' 
                : 'bg-gray-200 text-gray-500'
          }`}>
            {step}
          </div>
          {step < 4 && (
            <div className={`w-12 h-1 mx-2 ${
              step < currentStep ? 'bg-green-500' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
              <span className="text-gray-600">Back to Home</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">ADMINT</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StepIndicator />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <div className="text-center mb-8">
                  <Building className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Tell Us About Your Business</h2>
                  <p className="text-gray-600">Let's start with the basics</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Business Name *
                    </label>
                    <input
                      type="text"
                      {...register('businessName', { required: 'Business name is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="e.g., Sharma's Chai Corner"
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
                      {...register('businessType', { required: 'Business type is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select your business type</option>
                      {businessTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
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
                        Location *
                      </label>
                      <input
                        type="text"
                        {...register('location', { required: 'Location is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="e.g., Connaught Place, Delhi"
                      />
                      {errors.location && (
                        <p className="text-red-500 text-sm mt-1">{errors.location.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        <Phone className="w-4 h-4 inline mr-1" />
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        {...register('phone', { required: 'Phone number is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                        placeholder="e.g., +91 98765 43210"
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
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <div className="text-center mb-8">
                  <Target className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Campaign Goals & Budget</h2>
                  <p className="text-gray-600">What do you want to achieve?</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Campaign Goal *
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      {campaignGoals.map((goal) => (
                        <label key={goal.id} className="cursor-pointer">
                          <input
                            type="radio"
                            value={goal.id}
                            {...register('campaignGoal', { required: 'Campaign goal is required' })}
                            className="sr-only"
                          />
                          <div className={`p-4 border-2 rounded-lg transition-all ${
                            watch('campaignGoal') === goal.id
                              ? 'border-orange-500 bg-orange-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <h3 className="font-semibold text-gray-900">{goal.label}</h3>
                            <p className="text-sm text-gray-600">{goal.desc}</p>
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
                      Offer Details *
                    </label>
                    <textarea
                      {...register('offerDetails', { required: 'Offer details are required' })}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="e.g., 20% off on all tea varieties, Free home delivery on orders above ₹200"
                    />
                    {errors.offerDetails && (
                      <p className="text-red-500 text-sm mt-1">{errors.offerDetails.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <DollarSign className="w-4 h-4 inline mr-1" />
                      Budget Range *
                    </label>
                    <select
                      {...register('budget', { required: 'Budget range is required' })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    >
                      <option value="">Select your budget range</option>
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
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <div className="text-center mb-8">
                  <Target className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Target Audience</h2>
                  <p className="text-gray-600">Who are your ideal customers?</p>
                </div>

                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Age Group *
                      </label>
                      <select
                        {...register('targetAge', { required: 'Age group is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">Select age group</option>
                        <option value="18-25">18-25 years</option>
                        <option value="26-35">26-35 years</option>
                        <option value="36-45">36-45 years</option>
                        <option value="46-55">46-55 years</option>
                        <option value="55+">55+ years</option>
                        <option value="all">All ages</option>
                      </select>
                      {errors.targetAge && (
                        <p className="text-red-500 text-sm mt-1">{errors.targetAge.message}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Gender *
                      </label>
                      <select
                        {...register('targetGender', { required: 'Gender is required' })}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="all">All genders</option>
                      </select>
                      {errors.targetGender && (
                        <p className="text-red-500 text-sm mt-1">{errors.targetGender.message}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Location
                    </label>
                    <input
                      type="text"
                      {...register('targetLocation')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                      placeholder="e.g., Within 5km of Connaught Place"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Interests (Select all that apply)
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {interests.map((interest) => (
                        <button
                          key={interest}
                          type="button"
                          onClick={() => handleInterestToggle(interest)}
                          className={`p-3 text-sm rounded-lg border-2 transition-all ${
                            selectedInterests.includes(interest)
                              ? 'border-orange-500 bg-orange-50 text-orange-700'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          {interest}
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
                className="bg-white p-8 rounded-xl shadow-sm"
              >
                <div className="text-center mb-8">
                  <Palette className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                  <h2 className="text-2xl font-bold text-gray-900">Visual Preferences</h2>
                  <p className="text-gray-600">Make it uniquely yours</p>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Design Style *
                    </label>
                    <div className="grid md:grid-cols-2 gap-4">
                      {designStyles.map((style) => (
                        <label key={style.id} className="cursor-pointer">
                          <input
                            type="radio"
                            value={style.id}
                            {...register('style', { required: 'Design style is required' })}
                            className="sr-only"
                          />
                          <div className={`p-4 border-2 rounded-lg transition-all ${
                            watch('style') === style.id
                              ? 'border-orange-500 bg-orange-50'
                              : 'border-gray-200 hover:border-gray-300'
                          }`}>
                            <h3 className="font-semibold text-gray-900">{style.label}</h3>
                            <p className="text-sm text-gray-600">{style.desc}</p>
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
                        Primary Color
                      </label>
                      <input
                        type="color"
                        {...register('primaryColor')}
                        className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                        defaultValue="#ff6b35"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Secondary Color
                      </label>
                      <input
                        type="color"
                        {...register('secondaryColor')}
                        className="w-full h-12 border border-gray-300 rounded-lg cursor-pointer"
                        defaultValue="#4a90e2"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Upload className="w-4 h-4 inline mr-1" />
                      Upload Logo (Optional)
                    </label>
                    <input
                      type="file"
                      {...register('logo')}
                      accept="image/*"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      PNG, JPG up to 2MB. Best results with square images.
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
              disabled={currentStep === 1}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                currentStep === 1
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                className="flex items-center space-x-2 bg-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors"
              >
                <span>Next</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Create Campaign</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default CampaignWizard;