import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Download, 
  Sparkles, 
  ArrowRight,
  Mail,
  Calendar,
  CreditCard,
  FileText,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react';

const PaymentSuccessPage = () => {
  const [paymentData, setPaymentData] = useState<any>(null);
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const data = localStorage.getItem('paymentData');
    if (data) {
      setPaymentData(JSON.parse(data));
    }

    // Hide confetti after animation
    setTimeout(() => setShowConfetti(false), 3000);
  }, []);

  const quickStartSteps = [
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Create Your First Campaign',
      description: 'Use our AI wizard to generate your first professional campaign',
      action: 'Start Creating',
      link: '/create-campaign'
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: 'Explore Analytics',
      description: 'Track your campaign performance and optimize for better results',
      action: 'View Dashboard',
      link: '/dashboard'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Access Premium Features',
      description: 'Unlock advanced templates, high-res exports, and A/B testing',
      action: 'Explore Features',
      link: '/features'
    }
  ];

  if (!paymentData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No payment data found</p>
          <Link to="/pricing" className="text-orange-500 hover:text-orange-600">
            Back to Pricing
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden">
      {/* Confetti Animation */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-10">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: -10,
                rotate: 0,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: window.innerHeight + 10,
                rotate: 360,
                x: Math.random() * window.innerWidth
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                ease: "easeOut",
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
      )}

      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">ADMINT</span>
            </div>
            <Link
              to="/dashboard"
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Success Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Payment Successful! 🎉
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Welcome to ADMINT {paymentData.plan}!
          </p>
          <p className="text-gray-500">
            Your account has been upgraded and you're ready to create amazing campaigns.
          </p>
        </motion.div>

        {/* Payment Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <CreditCard className="w-6 h-6 mr-2 text-green-500" />
            Payment Details
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Order ID</p>
                <p className="font-semibold text-gray-900">{paymentData.orderId}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Plan</p>
                <p className="font-semibold text-gray-900">ADMINT {paymentData.plan}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Amount Paid</p>
                <p className="font-semibold text-gray-900">₹{paymentData.amount.toLocaleString()}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600">Business Name</p>
                <p className="font-semibold text-gray-900">{paymentData.businessName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold text-gray-900">{paymentData.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(paymentData.timestamp).toLocaleDateString('en-IN')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors">
              <Download className="w-4 h-4" />
              <span>Download Receipt</span>
            </button>
            <button className="flex items-center justify-center space-x-2 bg-blue-100 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-200 transition-colors">
              <Mail className="w-4 h-4" />
              <span>Email Receipt</span>
            </button>
          </div>
        </motion.div>

        {/* Quick Start Guide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-xl shadow-lg p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Zap className="w-6 h-6 mr-2 text-orange-500" />
            Quick Start Guide
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {quickStartSteps.map((step, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4 text-orange-500">
                  {step.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {step.description}
                </p>
                <Link
                  to={step.link}
                  className="inline-flex items-center space-x-1 text-orange-500 hover:text-orange-600 font-medium text-sm"
                >
                  <span>{step.action}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-8 text-white text-center"
        >
          <h2 className="text-2xl font-bold mb-4">
            You're All Set! 🚀
          </h2>
          <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
            Your ADMINT {paymentData.plan} account is active. Start creating professional campaigns 
            that will help grow your business and attract more customers.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/create-campaign"
              className="bg-white text-orange-500 px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Create Your First Campaign</span>
            </Link>
            <Link
              to="/dashboard"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-500 transition-all duration-300 inline-flex items-center justify-center space-x-2"
            >
              <span>Go to Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Support Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-600 mb-2">
            Need help getting started?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center text-sm">
            <a href="mailto:support@admint.in" className="text-orange-500 hover:text-orange-600">
              Email Support
            </a>
            <span className="hidden sm:inline text-gray-400">•</span>
            <a href="https://wa.me/919876543210" className="text-orange-500 hover:text-orange-600">
              WhatsApp Help
            </a>
            <span className="hidden sm:inline text-gray-400">•</span>
            <Link to="/help" className="text-orange-500 hover:text-orange-600">
              Help Center
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PaymentSuccessPage;