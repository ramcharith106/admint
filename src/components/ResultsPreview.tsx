import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Download, 
  Share2, 
  Copy, 
  CheckCircle,
  MessageCircle,
  Instagram,
  Facebook,
  Eye,
  ThumbsUp,
  TrendingUp,
  Smartphone,
  Monitor,
  Image as ImageIcon,
  Send,
  Clock,
  AlertCircle
} from 'lucide-react';
import { CampaignResponse } from '../types/webhook';
interface ResultsPreviewProps {
  campaignData: CampaignResponse;
  businessName: string;
  onCreateNew: () => void;
}

const ResultsPreview: React.FC<ResultsPreviewProps> = ({ 
  campaignData, 
  businessName, 
  onCreateNew 
}) => {
  const [copiedText, setCopiedText] = useState('');
  const [selectedSize, setSelectedSize] = useState('whatsapp');
  const [isPosting, setIsPosting] = useState(false);
  const [postStatus, setPostStatus] = useState<'pending' | 'approved' | 'posted' | 'failed'>('pending');

  const posterSizes = [
    { 
      id: 'whatsapp', 
      name: 'WhatsApp Status', 
      size: '1080x1920', 
      ratio: '9:16',
      icon: <MessageCircle className="w-4 h-4" />,
      description: 'Perfect for WhatsApp Status'
    },
    { 
      id: 'instagram', 
      name: 'Instagram Post', 
      size: '1080x1080', 
      ratio: '1:1',
      icon: <Instagram className="w-4 h-4" />,
      description: 'Square format for Instagram'
    },
    { 
      id: 'facebook', 
      name: 'Facebook Post', 
      size: '1200x630', 
      ratio: '1.91:1',
      icon: <Facebook className="w-4 h-4" />,
      description: 'Optimized for Facebook feed'
    },
    { 
      id: 'story', 
      name: 'Instagram Story', 
      size: '1080x1920', 
      ratio: '9:16',
      icon: <Smartphone className="w-4 h-4" />,
      description: 'Full screen story format'
    }
  ];

  const mockStats = {
    estimatedReach: '2,500-5,000',
    engagementRate: '8.5%',
    clickThroughRate: '3.2%',
    costPerClick: '₹12-18'
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(''), 2000);
  };

  const shareToWhatsApp = (text: string) => {
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // NEW: Approve and post to Instagram via Make.com automation
  const handleApproveAndPost = async () => {
    setIsPosting(true);
    setPostStatus('approved');
    
    try {
      console.log('📸 APPROVE & POST: Triggering Instagram automation via Make.com');
      
      const result = await webhookService.approveAndPostToInstagram(
        campaignData.campaignId || Date.now().toString(),
        campaignData.caption,
        campaignData.posterUrl,
        businessName
      );
      
      if (result.success) {
        setPostStatus('posted');
        console.log('✅ Instagram post automation successful');
      } else {
        setPostStatus('failed');
        console.error('❌ Instagram post automation failed:', result.error);
      }
    } catch (error) {
      setPostStatus('failed');
      console.error('❌ Instagram posting error:', error);
    } finally {
      setIsPosting(false);
    }
  };

  const downloadPoster = (format: string = 'png') => {
    // In a real app, this would trigger actual download
    const link = document.createElement('a');
    link.href = campaignData.posterUrl;
    link.download = `${businessName.replace(/\s+/g, '_')}_campaign_${selectedSize}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusColor = () => {
    switch (postStatus) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'approved': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'posted': return 'bg-green-100 text-green-800 border-green-200';
      case 'failed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = () => {
    switch (postStatus) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'approved': return <CheckCircle className="w-4 h-4" />;
      case 'posted': return <Instagram className="w-4 h-4" />;
      case 'failed': return <AlertCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusText = () => {
    switch (postStatus) {
      case 'pending': return 'Ready for Review';
      case 'approved': return 'Posting to Instagram...';
      case 'posted': return 'Posted to Instagram!';
      case 'failed': return 'Posting Failed';
      default: return 'Ready for Review';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Success Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4 flex items-center justify-center"
      >
        <CheckCircle className="w-6 h-6 mr-3" />
        <div className="text-center">
          <h2 className="font-semibold">🎉 Campaign Successfully Created for {businessName}!</h2>
          <p className="text-sm opacity-90">Your professional marketing campaign is ready for review and posting</p>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Campaign Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mb-6 p-4 rounded-lg border-2 ${getStatusColor()}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {getStatusIcon()}
              <span className="font-semibold">{getStatusText()}</span>
            </div>
            {postStatus === 'pending' && (
              <button
                onClick={handleApproveAndPost}
                disabled={isPosting}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-lg font-semibold hover:from-purple-600 hover:to-pink-600 transition-colors disabled:opacity-50 flex items-center space-x-2"
              >
                {isPosting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Posting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Approve & Post to Instagram</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>

        {/* Campaign Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {Object.entries(mockStats).map(([key, value], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-white/50"
            >
              <p className="text-sm text-gray-600 capitalize">
                {key.replace(/([A-Z])/g, ' $1').trim()}
              </p>
              <p className="text-lg font-semibold text-gray-900">{value}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Campaign Copy Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <MessageCircle className="w-6 h-6 text-blue-500 mr-2" />
              AI-Generated Campaign Copy
            </h2>

            {/* Main Caption */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Campaign Copy for {businessName}
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => copyToClipboard(campaignData.caption, 'caption')}
                    className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900 bg-gray-100 px-3 py-1 rounded-lg transition-colors"
                  >
                    {copiedText === 'caption' ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copiedText === 'caption' ? 'Copied!' : 'Copy'}</span>
                  </button>
                  <button
                    onClick={() => shareToWhatsApp(campaignData.caption)}
                    className="flex items-center space-x-1 text-sm text-white bg-green-500 hover:bg-green-600 px-3 py-1 rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg border">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-medium leading-relaxed">
                  {campaignData.caption}
                </pre>
              </div>
            </div>

            {/* Hashtags */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Hashtags</h3>
              <div className="flex flex-wrap gap-2">
                {campaignData.hashtags.map((hashtag, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium cursor-pointer hover:bg-blue-200 transition-colors"
                    onClick={() => copyToClipboard(hashtag, `hashtag-${index}`)}
                  >
                    {hashtag}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Performance Insights */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
                AI Performance Insights
              </h3>
              <div className="space-y-3">
                <div className="flex items-center text-sm">
                  <ThumbsUp className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-gray-700">Strong call-to-action with urgency creates FOMO</span>
                </div>
                <div className="flex items-center text-sm">
                  <Eye className="w-4 h-4 text-blue-500 mr-2" />
                  <span className="text-gray-700">Emojis and local content increase engagement by 35%</span>
                </div>
                <div className="flex items-center text-sm">
                  <MessageCircle className="w-4 h-4 text-purple-500 mr-2" />
                  <span className="text-gray-700">Local context improves conversion rates</span>
                </div>
                <div className="flex items-center text-sm">
                  <Smartphone className="w-4 h-4 text-orange-500 mr-2" />
                  <span className="text-gray-700">Optimized for mobile sharing and Instagram posting</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Poster Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 flex items-center">
              <ImageIcon className="w-6 h-6 text-purple-500 mr-2" />
              AI-Generated Poster
            </h2>

            {/* Size Selector */}
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-sm border border-white/50">
              <h3 className="font-semibold text-gray-900 mb-3">Select Format</h3>
              <div className="grid grid-cols-2 gap-2">
                {posterSizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size.id)}
                    className={`p-3 text-sm rounded-lg border-2 transition-all ${
                      selectedSize === size.id
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-1">
                      {size.icon}
                      <span className="font-medium">{size.name}</span>
                    </div>
                    <div className="text-xs text-gray-500">{size.size}</div>
                    <div className="text-xs text-gray-400">{size.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Poster Preview */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
              <div className="aspect-square bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-lg overflow-hidden relative">
                <img
                  src={campaignData.posterUrl}
                  alt={`Campaign Poster for ${businessName}`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to gradient design if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
                
                {/* Fallback gradient design */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 p-8 text-white flex flex-col justify-between">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 right-4 w-32 h-32 border-2 border-white rounded-full"></div>
                    <div className="absolute bottom-4 left-4 w-24 h-24 border-2 border-white rounded-full"></div>
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <h1 className="text-2xl font-bold mb-2">{businessName}</h1>
                    <p className="text-sm opacity-90">Professional Marketing Campaign</p>
                  </div>
                  
                  <div className="relative z-10 text-center">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-4 mb-4">
                      <p className="text-lg font-bold">Special Offer Available!</p>
                    </div>
                    <p className="text-sm">Contact us for amazing deals</p>
                  </div>
                  
                  <div className="relative z-10 text-center">
                    <p className="text-xs opacity-75">Generated by ADMINT AI</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-sm border border-white/50">
              <h3 className="font-semibold text-gray-900 mb-4">Download & Share</h3>
              <div className="space-y-3">
                <button 
                  onClick={() => downloadPoster('png')}
                  className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download {posterSizes.find(s => s.id === selectedSize)?.name} (PNG)</span>
                </button>
                
                <button 
                  onClick={() => downloadPoster('jpg')}
                  className="w-full bg-gray-100 text-gray-700 p-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Download All Sizes (ZIP)</span>
                </button>
                
                <button 
                  onClick={() => shareToWhatsApp(`${campaignData.caption}\n\nPoster: ${campaignData.posterUrl}`)}
                  className="w-full bg-green-500 text-white p-3 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Share to WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={onCreateNew}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-colors flex items-center justify-center space-x-2"
          >
            <TrendingUp className="w-4 h-4" />
            <span>Create Another Campaign</span>
          </button>
          
          <button
            onClick={() => window.location.href = '/dashboard'}
            className="bg-white/80 backdrop-blur-sm text-gray-700 px-8 py-3 rounded-lg font-semibold hover:bg-white transition-colors flex items-center justify-center space-x-2 border border-gray-200"
          >
            <Monitor className="w-4 h-4" />
            <span>View Dashboard</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default ResultsPreview;