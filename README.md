# ADMINT - AI Marketing Platform for Indian Small Businesses

A comprehensive AI-powered marketing platform designed specifically for Indian small businesses to create professional campaigns in minutes.

## 🚀 Features

### Free Plan
- Basic campaign creation
- Manual form-based workflow
- Standard templates
- Local storage

### Pro Plan
- **AI-Powered Campaign Generation** - Advanced AI creates professional campaigns automatically
- **Prompt Enhancement** - Custom instructions to enhance AI output
- **Auto-Posting** - Automatic posting to Instagram, WhatsApp Business, and Facebook
- **Advanced Analytics** - Detailed performance insights and predictions
- **HD Quality Exports** - High-resolution poster downloads
- **No Watermarks** - Clean, professional outputs

### Enterprise Plan
- Everything in Pro
- Custom branding
- API access
- Team collaboration
- Priority support

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Authentication**: Firebase Auth
- **Database**: Firestore
- **Automation**: n8n (Self-hosted)
- **AI Integration**: Google Gemini (via n8n)
- **Image Generation**: Flux AI (via n8n)
- **Deployment**: Netlify

## 🔧 Setup Instructions

### Prerequisites
- Node.js 18+
- n8n self-hosted instance
- Firebase project
- Google Gemini API access
- Flux AI API access

### Environment Variables

Create a `.env` file in the root directory:

```env
# n8n Self-Hosted Webhook Configuration
VITE_N8N_WEBHOOK_URL=http://localhost:5678/webhook/admint-campaign-generation
VITE_N8N_INSTAGRAM_WEBHOOK_URL=http://localhost:5678/webhook/admint-instagram-posting

# For production n8n instance
# VITE_N8N_WEBHOOK_URL=https://your-n8n-domain.com/webhook/admint-campaign-generation
# VITE_N8N_INSTAGRAM_WEBHOOK_URL=https://your-n8n-domain.com/webhook/admint-instagram-posting

VITE_ENVIRONMENT=development
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd admint-marketing-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Update `src/config/firebase.ts` with your Firebase config
   - Enable Authentication and Firestore in Firebase Console

4. **Set up n8n Workflows**
   - Install n8n: `npm install n8n -g`
   - Start n8n: `n8n start`
   - Import the provided n8n workflows (see `/n8n-workflows/` directory)

5. **Start the development server**
   ```bash
   npm run dev
   ```

## 📋 n8n Workflow Setup

### Campaign Generation Workflow
1. **Webhook Trigger**: `/webhook/admint-campaign-generation`
2. **Gemini AI Node**: Process campaign copy generation
3. **Flux AI Node**: Generate poster images
4. **Response Node**: Return generated content

### Instagram Posting Workflow
1. **Webhook Trigger**: `/webhook/admint-instagram-posting`
2. **Instagram API Node**: Post content to Instagram
3. **WhatsApp Business API Node**: Send to WhatsApp (optional)
4. **Facebook API Node**: Post to Facebook (optional)

### Required n8n Nodes
- HTTP Request nodes for API calls
- Webhook nodes for triggers
- Code nodes for data processing
- Conditional nodes for flow control

## 🔐 Authentication & User Management

The platform uses Firebase Authentication with the following features:
- Email/password authentication
- Google OAuth integration
- User profile management
- Plan-based access control

### User Plans
- **Free**: 3 campaigns/month, basic features
- **Pro**: 25 campaigns/month, AI features, auto-posting
- **Enterprise**: 100 campaigns/month, custom branding, API access

## 🎯 Campaign Creation Flow

### Free Users
1. Manual form completion (4 steps)
2. Basic campaign generation
3. Standard template application
4. Manual download and sharing

### Pro Users
1. AI-powered quick generation
2. Prompt enhancement options
3. Auto-posting configuration
4. Advanced analytics tracking

## 📊 Analytics & Insights

Pro and Enterprise users get access to:
- Campaign performance metrics
- Engagement predictions
- Reach estimates
- Click-through rate forecasts
- A/B testing suggestions

## 🌐 Multi-language Support

- **Hindi**: Full UI and AI generation support
- **Telugu**: Complete localization
- **English**: Default language

## 🚀 Deployment

### Frontend (Netlify)
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### n8n (Self-hosted)
```bash
# Using Docker
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n

# Or using PM2
pm2 start n8n
```

## 🔧 Configuration

### Firebase Setup
1. Create a Firebase project
2. Enable Authentication (Email/Password, Google)
3. Enable Firestore Database
4. Update security rules for user data

### n8n Configuration
1. Set up webhook endpoints
2. Configure API credentials for:
   - Google Gemini API
   - Flux AI API
   - Instagram Basic Display API
   - WhatsApp Business API
   - Facebook Graph API

## 📱 Mobile Responsiveness

The platform is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)

## 🎨 Design System

- **Colors**: Orange/Red gradient primary, Purple/Pink accents
- **Typography**: System fonts with proper hierarchy
- **Components**: Reusable, accessible components
- **Icons**: Lucide React icon library

## 🔒 Security Features

- Firebase Authentication
- Environment variable protection
- CORS configuration
- Input validation and sanitization
- Rate limiting (via n8n)

## 📈 Performance Optimization

- Code splitting with React.lazy
- Image optimization
- Bundle size optimization
- Caching strategies
- CDN integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Email: support@admint.in
- Documentation: [Link to docs]
- GitHub Issues: [Link to issues]

## 🗺 Roadmap

- [ ] Advanced A/B testing
- [ ] Video campaign generation
- [ ] WhatsApp Business integration
- [ ] Advanced analytics dashboard
- [ ] Mobile app development
- [ ] API for third-party integrations"# admint" 
