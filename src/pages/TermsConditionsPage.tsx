import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, FileText, Scale, AlertTriangle } from 'lucide-react';

const TermsConditionsPage = () => {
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
              <Link to="/" className="text-gray-600 hover:text-gray-900">Home</Link>
              <Link to="/dashboard" className="text-gray-600 hover:text-gray-900">Dashboard</Link>
              <Link
                to="/create-campaign"
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
              >
                Create Campaign
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scale className="w-8 h-8 text-purple-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
            <p className="text-xl text-gray-600">
              Please read these terms carefully before using ADMINT
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: January 2024
            </p>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start space-x-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-800 font-medium">Important Notice</p>
            <p className="text-amber-700 text-sm">
              By using ADMINT, you agree to be bound by these terms and conditions. 
              If you do not agree with any part of these terms, please do not use our service.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          
          {/* Acceptance */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms and Conditions ("Terms") govern your use of the ADMINT platform and services. 
              By accessing or using ADMINT, you agree to be bound by these Terms. These Terms apply to 
              all users of the service, including without limitation users who are browsers, vendors, 
              customers, merchants, and contributors of content.
            </p>
          </section>

          {/* Eligibility */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Eligibility</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ADMINT is designed specifically for Indian small businesses and entrepreneurs. To use our service, you must:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Be at least 18 years old or have parental consent</li>
              <li>Operate a legitimate business in India</li>
              <li>Have the legal authority to enter into this agreement</li>
              <li>Provide accurate and complete information during registration</li>
              <li>Comply with all applicable Indian laws and regulations</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              We reserve the right to refuse service to anyone for any reason at any time.
            </p>
          </section>

          {/* License to Use */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">License to Use</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Subject to your compliance with these Terms, ADMINT grants you a limited, non-exclusive, 
              non-transferable license to:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Access and use the ADMINT platform for your business marketing needs</li>
              <li>Generate AI-powered marketing campaigns and posters</li>
              <li>Download and use the generated content for your business promotion</li>
              <li>Share the generated content on social media and messaging platforms</li>
            </ul>
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-4">
              <h3 className="font-semibold text-red-800 mb-2">Restrictions</h3>
              <ul className="list-disc list-inside text-red-700 text-sm space-y-1">
                <li>You may not resell, redistribute, or sublicense ADMINT services</li>
                <li>You may not use our platform to create content for other businesses</li>
                <li>You may not reverse engineer or attempt to extract our AI algorithms</li>
                <li>You may not use the service for illegal or harmful activities</li>
              </ul>
            </div>
          </section>

          {/* Payments & Subscriptions */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Payments & Subscriptions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Subscription Plans</h3>
                <p className="text-gray-700 leading-relaxed">
                  ADMINT offers Free, Pro, and Enterprise subscription plans. Paid subscriptions are billed 
                  monthly or annually in advance. All prices are in Indian Rupees (₹) and include applicable taxes.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Processing</h3>
                <p className="text-gray-700 leading-relaxed">
                  Payments are processed securely through Razorpay. By providing payment information, you 
                  authorize us to charge the applicable fees to your chosen payment method.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Auto-Renewal</h3>
                <p className="text-gray-700 leading-relaxed">
                  Paid subscriptions automatically renew unless cancelled before the renewal date. 
                  You can cancel your subscription at any time from your account settings.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">GST Compliance</h3>
                <p className="text-gray-700 leading-relaxed">
                  All payments are subject to applicable GST (18%) as per Indian tax regulations. 
                  You will receive proper GST invoices for your records.
                </p>
              </div>
            </div>
          </section>

          {/* User Content */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">User Content</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              You retain ownership of all content you provide to ADMINT, including business information, 
              logos, and other materials. However, by using our service, you grant us:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>A license to use your content to provide our AI services</li>
              <li>Permission to process your data to generate marketing campaigns</li>
              <li>The right to use anonymized data for service improvement</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mt-4">
              You are responsible for ensuring that your content does not violate any laws, 
              infringe on third-party rights, or contain harmful or offensive material.
            </p>
          </section>

          {/* Termination */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Either party may terminate this agreement at any time:
            </p>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">By You</h3>
                <p className="text-gray-700 leading-relaxed">
                  You may cancel your account at any time by contacting support or using the 
                  cancellation option in your account settings.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">By Us</h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  We may suspend or terminate your account if you:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-1">
                  <li>Violate these Terms or our policies</li>
                  <li>Use the service for illegal activities</li>
                  <li>Fail to pay applicable fees</li>
                  <li>Engage in abusive or harmful behavior</li>
                </ul>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed mt-4">
              Upon termination, your access to the service will cease, but you may retain 
              previously downloaded content for your business use.
            </p>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              ADMINT provides its services "as is" without warranties of any kind. To the maximum 
              extent permitted by law:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>We do not guarantee uninterrupted or error-free service</li>
              <li>We are not liable for any indirect, incidental, or consequential damages</li>
              <li>Our total liability is limited to the amount you paid in the last 12 months</li>
              <li>We are not responsible for third-party content or services</li>
            </ul>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> Some jurisdictions do not allow the exclusion of certain warranties 
                or limitations of liability, so some of the above limitations may not apply to you.
              </p>
            </div>
          </section>

          {/* Intellectual Property */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Intellectual Property</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The ADMINT platform, including its AI algorithms, design, and functionality, is protected 
              by intellectual property laws. You acknowledge that:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>ADMINT owns all rights to the platform and its technology</li>
              <li>You receive only the limited license described in these Terms</li>
              <li>Generated content becomes your property for business use</li>
              <li>You must respect third-party intellectual property rights</li>
            </ul>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Governing Law</h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms and Conditions are governed by and construed in accordance with the laws of India. 
              Any disputes arising from these Terms or your use of ADMINT shall be subject to the exclusive 
              jurisdiction of the courts in Delhi, India. If any provision of these Terms is found to be 
              unenforceable, the remaining provisions will remain in full force and effect.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Changes to Terms</h2>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify users of significant 
              changes via email or through our platform. Your continued use of ADMINT after such modifications 
              constitutes your acceptance of the updated Terms. We recommend reviewing these Terms periodically 
              to stay informed of any changes.
            </p>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about these Terms and Conditions, please contact us:
            </p>
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-semibold text-gray-900">Legal Support</p>
                  <a href="mailto:support@admint.in" className="text-orange-500 hover:text-orange-600">
                    support@admint.in
                  </a>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                We will respond to legal inquiries within 5 business days.
              </p>
            </div>
          </section>
        </div>
      </div>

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
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link to="/terms-conditions" className="hover:text-white">Terms & Conditions</Link></li>
                <li><Link to="/refund-policy" className="hover:text-white">Refund Policy</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="mailto:support@admint.in" className="hover:text-white">Email Support</a></li>
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">WhatsApp</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ADMINT. Made with ❤️ for Indian businesses.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TermsConditionsPage;