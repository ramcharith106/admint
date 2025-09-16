import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  Target, 
  Zap, 
  TrendingUp, 
  Users, 
  Star,
  CheckCircle,
  ArrowRight,
  Play,
  Crown,
  Gift
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import LanguageSelector from '../components/LanguageSelector';
import UserAccountDropdown from '../components/UserAccountDropdown';

const LandingPage = () => {
  const { t } = useLanguage();
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-orange-500" />,
      title: t.aiPoweredCopy,
      description: t.aiPoweredCopyDesc
    },
    {
      icon: <Target className="w-8 h-8 text-green-500" />,
      title: t.customPosters,
      description: t.customPostersDesc
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      title: t.instantResults,
      description: t.instantResultsDesc
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-purple-500" />,
      title: t.whatsappReady,
      description: t.whatsappReadyDesc
    }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      business: "Chai Point, Delhi",
      rating: 5,
      text: "ADMINT helped me create professional campaigns for my chai shop. Sales increased by 40% in just 2 weeks!"
    },
    {
      name: "Priya Sharma",
      business: "Home Tiffin Service, Mumbai",
      rating: 5,
      text: "Perfect for small businesses like mine. The Hindi-English mix works perfectly for my customers."
    },
    {
      name: "Amit Patel",
      business: "Fashion Boutique, Ahmedabad",
      rating: 5,
      text: "Beautiful posters and compelling copy. My customers love the professional look!"
    }
  ];

  const businessTypes = [
    "Restaurant & Food",
    "Retail & Fashion",
    "Beauty & Salon",
    "Fitness & Wellness",
    "Education & Coaching",
    "Home Services"
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ADMINT</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-gray-900">{t.features}</a>
              <Link to="/pricing" className="text-gray-600 hover:text-gray-900">{t.pricing}</Link>
              <a href="#testimonials" className="text-gray-600 hover:text-gray-900">{t.successStories}</a>
              {isAuthenticated && (
                <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">{t.dashboard}</Link>
              )}
              <LanguageSelector />
              {isAuthenticated ? (
                <UserAccountDropdown />
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-600 hover:text-gray-900"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
                  >
                    Sign Up Free
                  </Link>
                </>
              )}
            </div>
            <div className="md:hidden flex items-center space-x-2">
              <LanguageSelector />
              {isAuthenticated ? (
                <UserAccountDropdown />
              ) : (
                <Link
                  to="/signup"
                  className="bg-orange-500 text-white px-3 py-2 rounded-lg hover:bg-orange-600 transition-colors text-sm"
                >
                  Sign Up
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-red-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center justify-center space-x-2 mb-4">
                <Gift className="w-6 h-6 text-orange-500" />
                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                  Limited Time: Start Free Forever
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                {t.createProfessionalCampaigns}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                  {" "}{t.inMinutes}{" "}
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
                {t.noDesignSkills}
                {" "}
                {t.professionalCampaigns}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Link
                to={isAuthenticated ? "/create-campaign" : "/signup"}
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>{isAuthenticated ? t.createCampaign : t.createFirstCampaignFree}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/pricing"
                className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-gray-400 transition-colors flex items-center justify-center space-x-2"
              >
                <Crown className="w-5 h-5" />
                <span>{t.viewPricing}</span>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto"
            >
              {businessTypes.map((type, index) => (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <p className="text-sm font-medium text-gray-700">{type}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.everythingYouNeed}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t.powerfulAITools}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 rounded-xl bg-gray-50 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.campaignReadySteps}
            </h2>
            <p className="text-xl text-gray-600">
              {t.fromIdeaToCampaign}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: t.tellUsAboutBusiness,
                description: "Share your business details, goals, and target audience"
              },
              {
                step: "2",
                title: "AI Creates Your Campaign",
                description: "Our AI generates compelling copy and beautiful posters"
              },
              {
                step: "3",
                title: "Download & Share",
                description: "Get your campaign files and share on WhatsApp instantly"
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.successStories}
            </h2>
            <p className="text-xl text-gray-600">
              {t.seeHowHelping}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 p-8 rounded-xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600">
                    {testimonial.business}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t.simplePricing}
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            {t.startFreeUpgrade}
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: t.free,
                price: '₹0',
                period: '/month',
                features: ['3 campaigns/month', 'Basic templates', 'Standard quality'],
                cta: t.startFree,
                popular: false
              },
              {
                name: t.pro,
                price: '₹200',
                period: '/month',
                features: ['10 campaigns/month', 'Premium templates', 'HD quality', 'No watermark'],
                cta: t.startProTrial,
                popular: true
              },
              {
                name: t.enterprise,
                price: '₹799',
                period: '/month',
                features: ['100 campaigns/month', 'Custom branding', 'API access', 'Priority support'],
                cta: t.contactSales,
                popular: false
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`bg-white p-8 rounded-xl shadow-sm ${
                  plan.popular ? 'ring-2 ring-orange-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  to={plan.name === t.free ? (isAuthenticated ? '/create-campaign' : '/signup') : '/pricing'}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/pricing"
              className="text-orange-500 hover:text-orange-600 font-medium inline-flex items-center space-x-1"
            >
              <span>View detailed pricing</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              {t.readyToGrow}
            </h2>
            <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
              {t.joinThousands}
            </p>
            <Link
              to={isAuthenticated ? "/create-campaign" : "/signup"}
              className="bg-white text-orange-500 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>{isAuthenticated ? t.createCampaign : t.startFreeCampaign}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">ADMINT</span>
              </div>
              <p className="text-gray-400">
                AI-powered marketing campaigns for Indian small businesses
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white">{t.features}</a></li>
                <li><Link to="/pricing" className="hover:text-white">{t.pricing}</Link></li>
                <li><a href="#" className="hover:text-white">Examples</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms-conditions" className="hover:text-white">Terms & Conditions</Link></li>
                <li><Link to="/refund-policy" className="hover:text-white">Refund Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">{t.support}</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="mailto:support@admint.in" className="hover:text-white">{t.emailSupport}</a></li>
                <li><a href="#" className="hover:text-white">{t.helpCenter}</a></li>
                <li><a href="#" className="hover:text-white">{t.whatsappHelp}</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ADMINT. {t.madeWithLove}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;