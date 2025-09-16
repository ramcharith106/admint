import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Sparkles, 
  TrendingUp, 
  Download, 
  Calendar,
  Eye,
  Share2,
  MoreVertical,
  Filter,
  Search,
  Bell
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import LanguageSelector from '../components/LanguageSelector';
import UserAccountDropdown from '../components/UserAccountDropdown';

const Dashboard = () => {
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const { t } = useLanguage();
  const { user } = useAuth();

  useEffect(() => {
    // Mock campaign data - in real app, this would come from API
    const mockCampaigns = [
      {
        id: 2,
        name: "Fashion Boutique Sale",
        type: "Retail & Fashion",
        created: "2024-01-12",
        status: "active",
        views: 856,
        shares: 32,
        downloads: 8
      },
      {
        id: 3,
        name: "Home Tiffin Service",
        type: "Restaurant & Food Service",
        created: "2024-01-10",
        status: "draft",
        views: 0,
        shares: 0,
        downloads: 0
      }
    ];

    // Check if there's a recent campaign in localStorage
    const recentCampaign = localStorage.getItem('campaignData');
    if (recentCampaign) {
      const parsedCampaign = JSON.parse(recentCampaign);
      const newCampaign = {
        id: Date.now(),
        name: parsedCampaign.businessName,
        type: parsedCampaign.businessType,
        created: new Date().toISOString().split('T')[0],
        status: "active",
        views: Math.floor(Math.random() * 1000) + 500,
        shares: Math.floor(Math.random() * 50) + 10,
        downloads: Math.floor(Math.random() * 20) + 5
      };
      setCampaigns([newCampaign, ...mockCampaigns]);
    } else {
      setCampaigns(mockCampaigns);
    }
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

  // Extract first name for welcome message
  const firstName = user?.name.split(' ')[0] || 'User';

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Enhanced Background Design */}
      <div className="fixed inset-0 z-0">
        {/* Primary gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-red-25 to-purple-50"></div>
        
        {/* Animated geometric shapes */}
        <div className="absolute inset-0">
          {/* Large floating circles */}
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-r from-orange-200/30 to-red-200/30 rounded-full blur-xl"
          ></motion.div>
          
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 60, 0],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute top-1/3 right-20 w-48 h-48 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-2xl"
          ></motion.div>
          
          <motion.div
            animate={{
              x: [0, 120, 0],
              y: [0, -80, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 18,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute bottom-20 left-1/4 w-40 h-40 bg-gradient-to-r from-blue-200/25 to-indigo-200/25 rounded-full blur-xl"
          ></motion.div>
          
          {/* Floating particles */}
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
            ></motion.div>
          ))}
          
          {/* Mesh gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-white/20"></div>
          
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, #ff6b35 2px, transparent 2px),
                               radial-gradient(circle at 75% 75%, #e74c3c 1px, transparent 1px)`,
              backgroundSize: '50px 50px'
            }}></div>
          </div>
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
                
                {/* Notifications */}
                <button className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* Language Selector */}
                <LanguageSelector />

                {/* User Account Dropdown */}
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
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {t.welcomeBack}, {firstName}! 👋
            </h1>
            <p className="text-gray-600">
              {t.manageCampaigns}
            </p>
          </div>
 
         )}

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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

          {/* Campaigns Section */}
          <div className="bg-white/70 backdrop-blur-sm rounded-lg shadow-sm border border-white/50">
            <div className="p-6 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center space-x-2 mb-4 sm:mb-0">
                  <TrendingUp className="w-6 h-6 text-orange-500" />
                  <h2 className="text-xl font-bold text-gray-900">{t.yourCampaigns}</h2>
                </div>
                
                {/* Search and Filter */}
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

            {/* Campaigns List */}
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

          {/* Quick Actions */}
          <div className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-6 text-white shadow-lg">
            <h3 className="text-xl font-bold mb-2">{t.readyToGrow}</h3>
            <p className="mb-4 opacity-90">
              Create professional campaigns that convert customers in minutes
            </p>
            <Link
              to="/create-campaign"
              className="bg-white text-orange-500 px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all inline-flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.createCampaign}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;