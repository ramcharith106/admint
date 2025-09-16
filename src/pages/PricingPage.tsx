import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Check, 
  X, 
  Star,
  ArrowRight,
  Shield,
  Zap,
  Users,
  Crown,
  Gift,
  HelpCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from '../components/LanguageSelector';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { t } = useLanguage();

  const plans = [
    {
      id: 'free',
      name: t.free,
      price: { monthly: 0, annual: 0 },
      description: t.perfectForTrying,
      features: [
        '3 campaigns per month',
        'Basic templates only',
        'Standard poster quality',
        'Email support',
        'ADMINT watermark on posters'
      ],
      limitations: [
        'Limited template library',
        'No A/B testing',
        'No analytics',
        'Standard resolution only'
      ],
      cta: t.startFree,
      popular: false,
      color: 'gray'
    },
    {
      id: 'pro',
      name: t.pro,
      price: { monthly: 200, annual: 160 },
      description: t.bestForGrowing,
      features: [
        '10 campaigns per month',
        'Advanced copy variations (3 options)',
        'Premium templates library',
        'High-resolution posters (2K)',
        'Multiple format exports',
        'A/B testing suggestions',
        'Performance analytics',
        'Priority email support',
        'No watermark'
      ],
      limitations: [],
      cta: t.startProTrial,
      popular: true,
      color: 'orange'
    },
    {
      id: 'enterprise',
      name: t.enterprise,
      price: { monthly: 799, annual: 639 },
      description: t.forEstablished,
      features: [
        '100 campaigns per month',
        'Everything in Pro +',
        'Custom branding options',
        'API access for bulk operations',
        'Dedicated account manager',
        'White-label solution',
        'Advanced analytics dashboard',
        'Multi-user team access (5 users)',
        'Phone support',
        'Custom integrations',
        'Bulk export tools'
      ],
      limitations: [],
      cta: t.contactSales,
      popular: false,
      color: 'purple'
    }
  ];

  const faqs = [
    {
      question: 'Can I change my plan anytime?',
      answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate the billing accordingly.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept all major payment methods including UPI, credit/debit cards, net banking, and digital wallets through Razorpay.'
    },
    {
      question: 'Is GST included in the pricing?',
      answer: 'GST (18%) will be added to your bill as per Indian tax regulations. You\'ll receive a proper GST invoice for your records.'
    },
    {
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 7-day money-back guarantee. If you\'re not satisfied, we\'ll refund your payment in full.'
    },
    {
      question: 'Can I use ADMINT for multiple businesses?',
      answer: 'Each plan is for one business. For multiple businesses, you can upgrade to Enterprise or purchase additional Pro plans.'
    },
    {
      question: 'What happens if I exceed my campaign limit?',
      answer: 'You can purchase additional campaigns at ₹25 each, or upgrade to a higher plan for better value.'
    }
  ];

  const paymentMethods = [
    { name: 'UPI', icon: '📱' },
    { name: 'Cards', icon: '💳' },
    { name: 'Net Banking', icon: '🏦' },
    { name: 'Wallets', icon: '💰' }
  ];

  const getPrice = (plan: typeof plans[0]) => {
    return isAnnual ? plan.price.annual : plan.price.monthly;
  };

  const getSavings = (plan: typeof plans[0]) => {
    if (plan.price.monthly === 0) return 0;
    return plan.price.monthly * 12 - plan.price.annual * 12;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ADMINT</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link to="/" className="text-gray-600 hover:text-gray-900">{t.home}</Link>
              <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">{t.dashboard}</Link>
              <LanguageSelector />
              <Link
                to="/create-campaign"
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Try Free
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-50 to-red-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.choosePerfectPlan}
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {t.startFreeScale}
            </p>

            {/* Annual Toggle */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
                {t.monthly}
              </span>
              <button
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  isAnnual ? 'bg-orange-500' : 'bg-gray-200'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    isAnnual ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
              <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
                {t.annual}
              </span>
              {isAnnual && (
                <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium">
                  {t.save20Percent}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular ? 'ring-2 ring-orange-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                      <Star className="w-4 h-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`w-12 h-12 mx-auto mb-4 rounded-lg flex items-center justify-center ${
                    plan.color === 'orange' ? 'bg-orange-100' :
                    plan.color === 'purple' ? 'bg-purple-100' : 'bg-gray-100'
                  }`}>
                    {plan.color === 'orange' ? <Crown className="w-6 h-6 text-orange-500" /> :
                     plan.color === 'purple' ? <Users className="w-6 h-6 text-purple-500" /> :
                     <Zap className="w-6 h-6 text-gray-500" />}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">
                      ₹{getPrice(plan).toLocaleString()}
                    </span>
                    <span className="text-gray-600">/{isAnnual ? 'year' : 'month'}</span>
                    {isAnnual && getSavings(plan) > 0 && (
                      <div className="text-sm text-green-600 font-medium mt-1">
                        Save ₹{getSavings(plan).toLocaleString()}/year
                      </div>
                    )}
                  </div>

                  <Link
                    to={plan.id === 'enterprise' ? '/contact' : `/payment?plan=${plan.id}&billing=${isAnnual ? 'annual' : 'monthly'}`}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${
                      plan.popular
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white hover:shadow-lg'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>

                {/* Features */}
                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                  {plan.limitations.map((limitation, idx) => (
                    <div key={idx} className="flex items-start space-x-3">
                      <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-500">{limitation}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {t.securePaymentMethods}
          </h2>
          <p className="text-gray-600 mb-8">
            {t.paySecurely}
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            {paymentMethods.map((method, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="text-3xl mb-2">{method.icon}</div>
                <p className="text-sm font-medium text-gray-700">{method.name}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 text-green-500" />
              <span>{t.sslEncrypted}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Gift className="w-4 h-4 text-blue-500" />
              <span>{t.moneyBack}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-purple-500" />
              <span>{t.gstCompliant}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {t.frequentlyAsked}
            </h2>
            <p className="text-gray-600">
              {t.everythingAboutPricing}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg shadow-sm"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  {openFaq === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4">
                    <p className="text-gray-600">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              {t.readyToGrow}
            </h2>
            <p className="text-xl text-orange-100 mb-8">
              {t.joinThousands}
            </p>
            <Link
              to="/create-campaign"
              className="bg-white text-orange-500 px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300 inline-flex items-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>{t.startFreeCampaign}</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;