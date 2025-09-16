import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User,
  Settings,
  CreditCard,
  Bell,
  HelpCircle,
  LogOut,
  Crown,
  ChevronDown,
  Shield,
  FileText,
  BarChart3,
  Palette,
  Download,
  Share2,
  Star,
  Gift
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface UserAccountDropdownProps {
  className?: string;
}

const UserAccountDropdown: React.FC<UserAccountDropdownProps> = ({ className = '' }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowDropdown(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.account-dropdown')) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'pro': return 'text-orange-600 bg-orange-100';
      case 'enterprise': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPlanIcon = (plan: string) => {
    switch (plan) {
      case 'pro': return <Crown className="w-3 h-3" />;
      case 'enterprise': return <Star className="w-3 h-3" />;
      default: return <Gift className="w-3 h-3" />;
    }
  };

  const accountMenuSections = [
    {
      title: 'Account',
      items: [
        {
          icon: <User className="w-4 h-4" />,
          label: 'Profile Settings',
          href: '/profile',
          description: 'Manage your personal information'
        },
        {
          icon: <Settings className="w-4 h-4" />,
          label: 'Account Settings',
          href: '/settings',
          description: 'Privacy and security settings'
        },
        {
          icon: <Bell className="w-4 h-4" />,
          label: 'Notifications',
          href: '/notifications',
          description: 'Email and push preferences'
        }
      ]
    },
    {
      title: 'Billing & Plans',
      items: [
        {
          icon: <CreditCard className="w-4 h-4" />,
          label: 'Billing & Subscription',
          href: '/billing',
          description: 'Manage your subscription and payments'
        },
        {
          icon: <Crown className="w-4 h-4" />,
          label: 'Upgrade Plan',
          href: '/pricing',
          description: 'Unlock more features and campaigns'
        },
        {
          icon: <Download className="w-4 h-4" />,
          label: 'Usage & Limits',
          href: '/usage',
          description: 'View your current usage and limits'
        }
      ]
    },
    {
      title: 'Campaign Tools',
      items: [
        {
          icon: <BarChart3 className="w-4 h-4" />,
          label: 'Analytics Dashboard',
          href: '/analytics',
          description: 'Detailed campaign performance metrics'
        },
        {
          icon: <Palette className="w-4 h-4" />,
          label: 'Brand Kit',
          href: '/brand-kit',
          description: 'Manage your brand colors and assets'
        },
        {
          icon: <Share2 className="w-4 h-4" />,
          label: 'Social Media Manager',
          href: '/social-manager',
          description: 'Schedule and manage social posts'
        }
      ]
    },
    {
      title: 'Support & Legal',
      items: [
        {
          icon: <HelpCircle className="w-4 h-4" />,
          label: 'Help & Support',
          href: '/help',
          description: 'Get help and contact support'
        },
        {
          icon: <FileText className="w-4 h-4" />,
          label: 'Legal Documents',
          href: '/legal',
          description: 'Terms, privacy policy, and more'
        },
        {
          icon: <Shield className="w-4 h-4" />,
          label: 'Security Center',
          href: '/security',
          description: 'Manage account security settings'
        }
      ]
    }
  ];

  if (!user) return null;

  return (
    <div className={`relative account-dropdown ${className}`}>
      <button
        onClick={() => setShowDropdown(!showDropdown)}
        className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <div className="flex items-center space-x-2">
          {user.avatar ? (
            <img 
              src={user.avatar} 
              alt={user.name}
              className="w-8 h-8 rounded-full object-cover"
            />
          ) : (
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
              {getInitials(user.name)}
            </div>
          )}
          <div className="hidden md:block text-left">
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <div className="flex items-center space-x-1">
              {getPlanIcon(user.plan)}
              <p className="text-xs text-gray-500 capitalize">{user.plan} Plan</p>
            </div>
          </div>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-md rounded-xl shadow-lg border border-gray-200/50 py-2 z-50 max-h-96 overflow-y-auto"
          >
            {/* User Info Header */}
            <div className="px-4 py-3 border-b border-gray-100">
              <div className="flex items-center space-x-3">
                {user.avatar ? (
                  <img 
                    src={user.avatar} 
                    alt={user.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {getInitials(user.name)}
                  </div>
                )}
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p className="text-sm text-gray-600">{user.email}</p>
                  <div className={`inline-flex items-center space-x-1 mt-1 px-2 py-1 rounded-full text-xs font-medium ${getPlanColor(user.plan)}`}>
                    {getPlanIcon(user.plan)}
                    <span className="capitalize">{user.plan} Plan</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Menu Sections */}
            <div className="py-2">
              {accountMenuSections.map((section, sectionIndex) => (
                <div key={section.title}>
                  <div className="px-4 py-2">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      {section.title}
                    </h3>
                  </div>
                  {section.items.map((item, index) => (
                    <Link
                      key={index}
                      to={item.href}
                      className="flex items-center space-x-3 px-4 py-3 hover:bg-gray-50 transition-colors"
                      onClick={() => setShowDropdown(false)}
                    >
                      <div className="text-gray-500">
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.description}</p>
                      </div>
                    </Link>
                  ))}
                  {sectionIndex < accountMenuSections.length - 1 && (
                    <div className="border-b border-gray-100 my-2"></div>
                  )}
                </div>
              ))}
            </div>

            {/* Upgrade Section (for Free users) */}
            {user.plan === 'free' && (
              <div className="border-t border-gray-100 p-4">
                <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-3 text-white">
                  <div className="flex items-center space-x-2 mb-2">
                    <Crown className="w-4 h-4" />
                    <span className="text-sm font-semibold">Upgrade to Pro</span>
                  </div>
                  <p className="text-xs opacity-90 mb-3">
                    Get unlimited campaigns, premium templates, and more!
                  </p>
                  <Link
                    to="/pricing"
                    className="block w-full bg-white text-orange-500 text-center py-2 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors"
                    onClick={() => setShowDropdown(false)}
                  >
                    Upgrade Now
                  </Link>
                </div>
              </div>
            )}

            {/* Logout */}
            <div className="border-t border-gray-100 py-2">
              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 px-4 py-3 w-full text-left hover:bg-red-50 transition-colors text-red-600"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Sign Out</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserAccountDropdown;