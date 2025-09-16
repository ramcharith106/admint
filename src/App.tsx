import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import CampaignWizard from './pages/CampaignWizard';
import WebhookCampaignWizard from './pages/WebhookCampaignWizard';
import TieredCampaignWizard from './pages/TieredCampaignWizard';
import ProCampaignWizard from './pages/ProCampaignWizard';
import ProcessingScreen from './pages/ProcessingScreen';
import ResultsPage from './pages/ResultsPage';
import Dashboard from './pages/Dashboard';
import EnhancedDashboard from './pages/EnhancedDashboard';
import PricingPage from './pages/PricingPage';
import PaymentPage from './pages/PaymentPage';
import PaymentSuccessPage from './pages/PaymentSuccessPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import RefundPolicyPage from './pages/RefundPolicyPage';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <Router>
          <div className="min-h-screen bg-gray-50">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-conditions" element={<TermsConditionsPage />} />
              <Route path="/refund-policy" element={<RefundPolicyPage />} />
              
              {/* Protected Routes */}
              <Route path="/create-campaign" element={
                <ProtectedRoute>
                  <TieredCampaignWizard />
                </ProtectedRoute>
              } />
              <Route path="/create-campaign-pro" element={
                <ProtectedRoute>
                  <ProCampaignWizard />
                </ProtectedRoute>
              } />
              <Route path="/create-campaign-advanced" element={
                <ProtectedRoute>
                  <WebhookCampaignWizard />
                </ProtectedRoute>
              } />
              <Route path="/create-campaign-old" element={
                <ProtectedRoute>
                  <CampaignWizard />
                </ProtectedRoute>
              } />
              <Route path="/processing" element={
                <ProtectedRoute>
                  <ProcessingScreen />
                </ProtectedRoute>
              } />
              <Route path="/results" element={
                <ProtectedRoute>
                  <ResultsPage />
                </ProtectedRoute>
              } />
              <Route path="/dashboard" element={
                <ProtectedRoute>
                  <EnhancedDashboard />
                </ProtectedRoute>
              } />
              <Route path="/payment" element={
                <ProtectedRoute>
                  <PaymentPage />
                </ProtectedRoute>
              } />
              <Route path="/payment-success" element={
                <ProtectedRoute>
                  <PaymentSuccessPage />
                </ProtectedRoute>
              } />
            </Routes>
          </div>
        </Router>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;