import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, RefreshCw, Clock, Mail, CheckCircle, XCircle } from 'lucide-react';

const RefundPolicyPage = () => {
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
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <RefreshCw className="w-8 h-8 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Refund Policy</h1>
            <p className="text-xl text-gray-600">
              We want you to be completely satisfied with ADMINT
            </p>
            <p className="text-sm text-gray-500 mt-2">
              Last updated: January 2024
            </p>
          </div>
        </div>
      </div>

      {/* Quick Summary */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">Quick Summary</h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-blue-800">3-day refund window</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-blue-500" />
              <span className="text-blue-800">7 business days processing</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-orange-500" />
              <span className="text-blue-800">Email support@admint.in</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white rounded-xl shadow-sm p-8 space-y-8">
          
          {/* Our Commitment */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to You</h2>
            <p className="text-gray-700 leading-relaxed">
              At ADMINT, we're committed to helping Indian small businesses succeed with AI-powered marketing. 
              We stand behind our service and want you to be completely satisfied. This refund policy outlines 
              when and how you can request a refund, ensuring transparency and fairness for all our users.
            </p>
          </section>

          {/* Free Plan Users */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Free Plan Users</h2>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-600 font-semibold text-sm">₹0</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">No Payment, No Refund</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Since our Free plan doesn't involve any payment, there are no refunds applicable. 
                    You can use the Free plan indefinitely with its included features: 3 campaigns per month, 
                    basic templates, and standard quality posters.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-2">
                    If you're not satisfied with the Free plan features, you can upgrade to Pro or Enterprise 
                    at any time to access premium features.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Pro & Enterprise Plans */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Pro & Enterprise Plans</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              We offer a satisfaction guarantee for our paid plans. Here's how our refund policy works:
            </p>
            
            <div className="space-y-6">
              <div className="border border-green-200 rounded-lg p-6 bg-green-50">
                <div className="flex items-start space-x-3">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-green-900 mb-2">Eligible for Refund</h3>
                    <ul className="text-green-800 space-y-2">
                      <li>• Request made within 3 days of initial payment</li>
                      <li>• You haven't used more than 2 campaigns from your plan</li>
                      <li>• No previous refunds on your account</li>
                      <li>• Account is in good standing (no policy violations)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border border-red-200 rounded-lg p-6 bg-red-50">
                <div className="flex items-start space-x-3">
                  <XCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-red-900 mb-2">Not Eligible for Refund</h3>
                    <ul className="text-red-800 space-y-2">
                      <li>• More than 3 days have passed since payment</li>
                      <li>• You've used more than 2 campaigns from your plan</li>
                      <li>• Subscription renewal payments (only initial payments)</li>
                      <li>• Account suspended for policy violations</li>
                      <li>• Partial month refunds (we don't prorate)</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> The 3-day refund window starts from your initial payment date, 
                not from when you first use the service. We encourage you to try our Free plan first 
                to ensure ADMINT meets your needs.
              </p>
            </div>
          </section>

          {/* How to Request */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Request a Refund</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              If you meet the eligibility criteria above, follow these simple steps to request your refund:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                  1
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Send an Email</h3>
                  <p className="text-gray-700">
                    Email us at <a href="mailto:support@admint.in" className="text-orange-500 hover:text-orange-600">support@admint.in</a> with 
                    the subject line "Refund Request"
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                  2
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Include Required Information</h3>
                  <ul className="text-gray-700 space-y-1">
                    <li>• Your registered email address</li>
                    <li>• Order ID or transaction reference</li>
                    <li>• Reason for refund request</li>
                    <li>• Copy of your payment receipt</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold">
                  3
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Wait for Confirmation</h3>
                  <p className="text-gray-700">
                    We'll review your request within 24 hours and send you a confirmation email
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mt-6">
              <h3 className="font-semibold text-gray-900 mb-2">Email Template</h3>
              <div className="bg-white p-4 rounded border text-sm text-gray-700">
                <p><strong>Subject:</strong> Refund Request</p>
                <br />
                <p>Dear ADMINT Support,</p>
                <br />
                <p>I would like to request a refund for my recent purchase.</p>
                <br />
                <p><strong>Email:</strong> [Your registered email]<br />
                <strong>Order ID:</strong> [Your order ID]<br />
                <strong>Reason:</strong> [Brief reason for refund]</p>
                <br />
                <p>I have attached my payment receipt for reference.</p>
                <br />
                <p>Thank you,<br />
                [Your name]</p>
              </div>
            </div>
          </section>

          {/* Refund Timeline */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Refund Processing Timeline</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Once your refund request is approved, here's what you can expect:
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Clock className="w-6 h-6 text-blue-500" />
                <div>
                  <h3 className="font-semibold text-gray-900">Processing Time</h3>
                  <p className="text-gray-700 text-sm">7 business days from approval</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <RefreshCw className="w-6 h-6 text-green-500" />
                <div>
                  <h3 className="font-semibold text-gray-900">Refund Method</h3>
                  <p className="text-gray-700 text-sm">Original payment method (UPI, card, etc.)</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <Mail className="w-6 h-6 text-orange-500" />
                <div>
                  <h3 className="font-semibold text-gray-900">Confirmation</h3>
                  <p className="text-gray-700 text-sm">Email notification when refund is processed</p>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
              <p className="text-yellow-800 text-sm">
                <strong>Important:</strong> Refund processing times may vary depending on your bank or 
                payment provider. While we process refunds within 7 business days, it may take additional 
                time to appear in your account.
              </p>
            </div>
          </section>

          {/* Non-refundable Situations */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Non-refundable Situations</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              While we strive to be fair and accommodating, certain situations are not eligible for refunds:
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Change of Mind</h3>
                  <p className="text-gray-700 text-sm">
                    Refunds after the 3-day window due to change of mind or business needs
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Excessive Usage</h3>
                  <p className="text-gray-700 text-sm">
                    Accounts that have used more than 2 campaigns from their paid plan
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Policy Violations</h3>
                  <p className="text-gray-700 text-sm">
                    Accounts suspended or terminated for violating our terms of service
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Technical Issues</h3>
                  <p className="text-gray-700 text-sm">
                    Temporary service disruptions or minor technical difficulties
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-gray-900">Subscription Renewals</h3>
                  <p className="text-gray-700 text-sm">
                    Automatic renewal charges (only initial subscription payments are refundable)
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Alternative Solutions */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Before Requesting a Refund</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We want to help you succeed with ADMINT. Before requesting a refund, consider these alternatives:
            </p>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">Get Support</h3>
                <p className="text-blue-800 text-sm">
                  Contact our support team for help with any issues or questions about using ADMINT effectively.
                </p>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-2">Plan Downgrade</h3>
                <p className="text-green-800 text-sm">
                  Consider downgrading to a lower plan that better fits your needs instead of canceling entirely.
                </p>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="font-semibold text-purple-900 mb-2">Training Resources</h3>
                <p className="text-purple-800 text-sm">
                  Access our help center and tutorials to get the most out of ADMINT's features.
                </p>
              </div>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h3 className="font-semibold text-orange-900 mb-2">Account Pause</h3>
                <p className="text-orange-800 text-sm">
                  Temporarily pause your subscription if you need a break, rather than canceling permanently.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Information */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Questions About Refunds?</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              If you have any questions about our refund policy or need assistance with your account, 
              we're here to help:
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg">
              <div className="flex items-center space-x-3 mb-4">
                <Mail className="w-5 h-5 text-orange-500" />
                <div>
                  <p className="font-semibold text-gray-900">Email Support</p>
                  <a href="mailto:support@admint.in" className="text-orange-500 hover:text-orange-600">
                    support@admint.in
                  </a>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div>
                  <p><strong>Response Time:</strong> Within 24 hours</p>
                  <p><strong>Business Hours:</strong> 9 AM - 6 PM IST</p>
                </div>
                <div>
                  <p><strong>Languages:</strong> English, Hindi</p>
                  <p><strong>Weekends:</strong> Limited support</p>
                </div>
              </div>
            </div>
          </section>

          {/* Policy Updates */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Policy Updates</h2>
            <p className="text-gray-700 leading-relaxed">
              We may update this refund policy from time to time to reflect changes in our services or 
              legal requirements. Any changes will be posted on this page with an updated "Last modified" date. 
              We encourage you to review this policy periodically. Your continued use of ADMINT after any 
              changes constitutes acceptance of the updated policy.
            </p>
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

export default RefundPolicyPage;