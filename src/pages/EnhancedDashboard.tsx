import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Download, 
  Eye,
  Share2,
  MoreVertical,
  Filter,
  Search,
  Bell,
  Crown,
  Zap,
  BarChart3,
  Target,
  Lock,
  ArrowRight
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import { usePlanFeatures } from '../hooks/usePlanFeatures';
import LanguageSelector from '../components/LanguageSelector';
import UserAccountDropdown from '../components/UserAccountDropdown';
import PlanBadge from '../components/PlanBadge';
import UsageMeter from '../components/UsageMeter';
import UpgradePrompt from '../components/UpgradePrompt';
import FeatureComparison from '../components/FeatureComparison';

const EnhancedDashboard = () => {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const { t } = useLanguage();
  const { user } = useAuth();
  const { currentPlan, hasFeature, isFree, isPro } = usePlanFeatures();

  // Mock usage data
  const mockUsage = {
    campaignsUsed: isFree ? 2 : isPro ? 8 : 15,
    templatesUsed: isFree ? 3 : isPro ? 12 : 25,
    exportsUsed: isFree ? 7 : isPro ? 35 : 80,
    resetDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
  };

  useEffect(() => {
    // Mock campaign data
    const mockCampaigns = [
      {
        id: 1,
        name: "Summer Sale Campaign",
        type: "Retail & Fashion",
        created: "2024-01-15",
        status: "active",
        views: 1250,
        shares: 45,
        downloads: 12,
        aiGenerated: true
      },
      {
        id: 2,
        name: "Festival Special",
        type: "Restaurant & Food Service",
        created: "2024-01-12",
        status: "active",
        views: 856,
        shares: 32,
        downloads: 8,
        aiGenerated: false
      },
      {
        id: 3,
        name: "New Product Launch",
        type: "Electronics",
        created: "2024-01-10",
        status: "draft",
        views: 0,
        shares: 0,
        downloads: 0,
        aiGenerated: true
      }
    ];

    setCampaigns(mockCampaigns);
  }, []);

  const stats = {
    totalCampaigns: campaigns.length,
    totalViews: campaigns.reduce((sum, campaign) => sum + campaign.views, 0),
    totalShares: campaigns.reduce((sum, campaign) => sum + campaign.shares, 0),
    totalDownloads: campaigns.reduce((sum, campaign) => sum + campaign.downloads, 0)
  };

  const filteredCampaigns = campaigns.filter(campaign => {
    const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         campaign.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || campaign.status === filterType;
    return matchesSearch && matchesFilter;
  });

  const firstName = user?.name.split(' ')[0] || 'User';

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'campaigns', label: 'Campaigns', icon: <Target className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <TrendingUp className="w-4 h-4" />, proOnly: true },
    { id: 'features', label: 'Features', icon: <Sparkles className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Upgrade Prompt Modal */}
      {showUpgradePrompt && (
        <UpgradePrompt
          feature="Advanced Analytics"
          description="Get detailed insights into your campaign performance with advanced analytics and reporting"
          onClose={() => setShowUpgradePrompt(false)}
          variant="modal"
        />
      )}

      {/* Enhanced Background Design */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-red-25 to-purple-50"></div>
        
        {/* Animated geometric shapes */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 100 - 50, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: "easeInOut"
              }}
              className="absolute w-2 h-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content with backdrop blur */}
      <div className="relative z-10 backdrop-blur-sm">
        {/* Header */}
        <div className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-6 h-6 text-orange-500" />
                <span className="text-xl font-bold text-gray-900">ADMINT</span>
              </div>
              <div className="flex items-center space-x-4">
                <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                  {t.home}
                </Link>
                
                <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                <LanguageSelector />
                <UserAccountDropdown />

                <Link
                  to="/create-campaign"
                  className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.newCampaign}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section with Plan Info */}
          <div className="mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {t.welcomeBack}, {firstName}! 👋
              </h1>
              <p className="text-gray-600">
                {t.manageCampaigns}
              </p>
            </div>
            <div className="mt-4 lg:mt-0 flex items-center space-x-4">
              <PlanBadge plan={user?.plan || 'free'} size="lg" />
              {isFree && (
                <Link
                  to="/pricing"
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2 rounded-lg hover:from-orange-600 hover:to-red-600 transition-colors flex items-center space-x-2"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade</span>
                </Link>
              )}
            </div>
          </div>

          {/* Upgrade Banner for Free Users */}
          {isFree && (
            <div className="mb-8">
              <UpgradePrompt
                feature="AI Campaign Generation"
                description="Create professional campaigns 10x faster with AI-powered content generation"
                variant="banner"
              />
            </div>
          )}

          {/* Tabs */}
          <div className="mb-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      if (tab.proOnly && !hasFeature('analytics')) {
                        setShowUpgradePrompt(true);
                        return;
                      }
                      setActiveTab(tab.id);
                    }}
                    className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab.id
                        ? 'border-orange-500 text-orange-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.proOnly && !hasFeature('analytics') && (
                      <Lock className="w-3 h-3 text-gray-400" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'overview' && (
              <>
                {/* Stats Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-orange-500" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">{t.totalCampaigns}</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalCampaigns}</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Eye className="w-5 h-5 text-blue-500" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">{t.totalViews}</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalViews.toLocaleString()}</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Share2 className="w-5 h-5 text-green-500" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">{t.totalShares}</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalShares}</p>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50"
                  >
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <Download className="w-5 h-5 text-purple-500" />
                      </div>
                      <div className="ml-4">
                        <p className="text-sm text-gray-600">{t.downloads}</p>
                        <p className="text-2xl font-bold text-gray-900">{stats.totalDownloads}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Usage Meters */}
                <div className="grid md:grid-cols-3 gap-6">
                  <UsageMeter
                    label="Monthly Campaigns"
                    used={mockUsage.campaignsUsed}
                    limit={currentPlan.limits.campaigns}
                    unit="campaigns"
                  />
                  
                  <UsageMeter
                    label="Template Usage"
                    used={mockUsage.templatesUsed}
                    limit={currentPlan.limits.templates}
                    unit="templates"
                  />
                  
                  <UsageMeter
                    label="Exports"
                    used={mockUsage.exportsUsed}
                    limit={currentPlan.limits.exports}
                    unit="exports"
                  />
                </div>
              </>
            )}

            {activeTab === 'campaigns' && (
              <div className="bg-white/70 backdrop-blur-sm rounded-lg shadow-sm border border-white/50">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center space-x-2 mb-4 sm:mb-0">
                      <TrendingUp className="w-6 h-6 text-orange-500" />
                      <h2 className="text-xl font-bold text-gray-900">{t.yourCampaigns}</h2>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                      <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder={t.searchCampaigns}
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                        />
                      </div>
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white/80 backdrop-blur-sm"
                      >
                        <option value="all">{t.allStatus}</option>
                        <option value="active">{t.active}</option>
                        <option value="draft">{t.draft}</option>
                        <option value="paused">{t.paused}</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  {filteredCampaigns.length === 0 ? (
                    <div className="text-center py-12">
                      <Sparkles className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {campaigns.length === 0 ? t.noCampaignsYet : 'No campaigns found'}
                      </h3>
                      <p className="text-gray-600 mb-4">
                        {campaigns.length === 0 
                          ? t.createFirstCampaign
                          : 'Try adjusting your search or filter criteria'}
                      </p>
                      {campaigns.length === 0 && (
                        <Link
                          to="/create-campaign"
                          className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors inline-flex items-center space-x-2"
                        >
                          <Plus className="w-4 h-4" />
                          <span>{t.createFirstCampaign}</span>
                        </Link>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredCampaigns.map((campaign, index) => (
                        <motion.div
                          key={campaign.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="border border-gray-200/50 rounded-lg p-4 hover:shadow-md transition-shadow bg-white/50 backdrop-blur-sm"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-lg font-semibold text-gray-900">
                                  {campaign.name}
                                </h3>
                                <span className={`px-2 py-1 text-xs rounded-full ${
                                  campaign.status === 'active' 
                                    ? 'bg-green-100 text-green-700'
                                    : campaign.status === 'draft'
                                      ? 'bg-yellow-100 text-yellow-700'
                                      : 'bg-gray-100 text-gray-700'
                                }`}>
                                  {campaign.status}
                                </span>
                                {campaign.aiGenerated && (
                                  <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-700 flex items-center space-x-1">
                                    <Zap className="w-3 h-3" />
                                    <span>AI</span>
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mb-3">{campaign.type}</p>
                              
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                                <div>
                                  <p className="text-gray-500">Created</p>
                                  <p className="font-medium text-gray-900">
                                    {new Date(campaign.created).toLocaleDateString()}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Views</p>
                                  <p className="font-medium text-gray-900">{campaign.views.toLocaleString()}</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Shares</p>
                                  <p className="font-medium text-gray-900">{campaign.shares}</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Downloads</p>
                                  <p className="font-medium text-gray-900">{campaign.downloads}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-2 ml-4">
                              <Link
                                to="/results"
                                className="text-orange-500 hover:text-orange-600 p-2 rounded-lg hover:bg-orange-50 transition-colors"
                              >
                                <Eye className="w-4 h-4" />
                              </Link>
                              <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors">
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="space-y-6">
                {hasFeature('analytics') ? (
                  <>
                    <div className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Campaign Performance</h3>
                      <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                        <p className="text-gray-500">Analytics charts would go here</p>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
                        <h4 className="font-semibold text-gray-900 mb-4">Top Performing Campaigns</h4>
                        <div className="space-y-3">
                          {campaigns.slice(0, 3).map((campaign) => (
                            <div key={campaign.id} className="flex items-center justify-between">
                              <span className="text-sm text-gray-700">{campaign.name}</span>
                              <span className="text-sm font-semibold text-gray-900">{campaign.views} views</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="bg-white/70 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
                        <h4 className="font-semibold text-gray-900 mb-4">Engagement Metrics</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">Average CTR</span>
                            <span className="text-sm font-semibold text-green-600">3.2%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">Engagement Rate</span>
                            <span className="text-sm font-semibold text-green-600">8.5%</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-700">Share Rate</span>
                            <span className="text-sm font-semibold text-green-600">2.1%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <UpgradePrompt
                    feature="Advanced Analytics"
                    description="Get detailed insights into your campaign performance with advanced analytics, A/B testing, and conversion tracking"
                  />
                )}
              </div>
            )}

            {activeTab === 'features' && (
              <FeatureComparison currentPlan={user?.plan || 'free'} />
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-6 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-2">{t.readyToGrow}</h3>
            <p className="mb-4 opacity-90">
              Create professional campaigns that convert customers in minutes
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/create-campaign"
                className="bg-white text-orange-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all inline-flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>{t.createCampaign}</span>
              </Link>
              
              {isFree && (
                <Link
                  to="/pricing"
                  className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-orange-500 transition-all inline-flex items-center justify-center space-x-2"
                >
                  <Crown className="w-4 h-4" />
                  <span>Upgrade to Pro</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedDashboard;