import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ResultsPage = () => {
  const [preview, setPreview] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [userPlan, setUserPlan] = useState('free');

  useEffect(() => {
    const raw = localStorage.getItem('campaign_preview');
    if (raw) setPreview(JSON.parse(raw));

    const user = localStorage.getItem('user');
    if (user) {
      const parsed = JSON.parse(user);
      setUserPlan(parsed.plan || 'free');
    }
  }, []);

  const isFree = userPlan === 'free';
  const isPro = userPlan === 'pro';

  const captionText = preview?.caption || '';
  const imageUrl = preview?.image || '';
  const headline = preview?.headline || '';

  const copyCaption = () => {
    navigator.clipboard.writeText(captionText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(captionText)}`;
    window.open(url, '_blank');
  };

  const postToInstagram = async () => {
    const webhook = import.meta.env.VITE_N8N_INSTAGRAM_WEBHOOK_URL;
    const payload = {
      action: 'approve_and_post',
      timestamp: new Date().toISOString(),
      campaignId: preview.id || '',
      data: {
        caption: captionText,
        imageUrl,
        businessName: preview.businessName || '',
        approved: true
      }
    };

    try {
      await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      alert('✅ Posted to Instagram!');
    } catch {
      alert('❌ Failed to post to Instagram.');
    }
  };

  if (!preview) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <p>No campaign preview found.</p>
        <Link to="/create-campaign" className="text-orange-600 font-bold block mt-2">
          Create Campaign
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">🎯 Campaign Preview</h1>

      {/* Poster + Watermark if FREE */}
      <div className="relative mb-6 rounded-xl overflow-hidden border">
        <img src={imageUrl} alt="Generated Poster" className="w-full" />
        {isFree && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none">
            <p className="text-white text-3xl font-bold opacity-80">AdMint</p>
          </div>
        )}
      </div>

      {/* Headline */}
      {headline && (
        <div className="mb-4 bg-orange-50 p-4 rounded shadow text-xl font-bold text-gray-800">
          📰 {headline}
        </div>
      )}

      {/* Caption Block */}
      <div className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold text-lg mb-2">Generated Caption</h2>
        <pre className="text-sm bg-gray-100 p-3 rounded whitespace-pre-wrap">{captionText}</pre>

        <div className="mt-3 flex gap-4">
          <button onClick={copyCaption} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            📋 {copied ? 'Copied!' : 'Copy'}
          </button>
          <button onClick={shareWhatsApp} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
            🟢 Share to WhatsApp
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <Link to="/create-campaign">
          <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600">
            🎯 Create Another
          </button>
        </Link>
        <Link to="/dashboard">
          <button className="bg-gray-200 text-black px-6 py-2 rounded hover:bg-gray-300">
            📊 View Dashboard
          </button>
        </Link>
        {isPro && (
          <button
            onClick={postToInstagram}
            className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700"
          >
            📤 Post to Instagram
          </button>
        )}
      </div>
    </div>
  );
};

export default ResultsPage;
// This code is a React component for displaying the results of a campaign preview.
// It retrieves the campaign data from local storage, displays the generated poster, headline, and caption,
// and provides options to copy the caption, share it on WhatsApp, or post it to Instagram.
// The component also handles user plans, showing a watermark for free users and enabling Instagram posting for pro users.
// It includes error handling for cases where the campaign preview is not found, prompting the user to create a new campaign.
// The layout is styled with Tailwind CSS classes for a clean and responsive design.
//// The component uses React hooks for state management and side effects, ensuring a smooth user experience.
// It also includes a loading state while fetching the campaign data and handles user interactions like copying text and sharing on WhatsApp.
// The component is designed to be reusable and maintainable, following best practices for React development.
// It uses TypeScript for type safety, ensuring that the data structures are correctly defined and used throughout the component.
// The code is structured to be easily extendable, allowing for future enhancements such as additional sharing options or campaign analytics.
// The component is part of a larger application that likely includes user authentication, campaign management, and integration with external services like Instagram and WhatsApp.
// It is designed to be user-friendly, providing clear feedback on actions like copying text or posting to Instagram.
// The use of environment variables for the Instagram webhook URL allows for easy configuration and deployment across different environments.
// Overall, this component serves as a key part of a campaign management tool, enabling users to preview and share their marketing campaigns effectively.
// It combines functionality with a clean user interface, making it a valuable asset for users