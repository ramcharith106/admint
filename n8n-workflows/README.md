# n8n Workflows for ADMINT

This directory contains the n8n workflow configurations for ADMINT's AI automation.

## Workflows Included

### 1. Campaign Generation Workflow
- **File**: `campaign-generation.json`
- **Webhook**: `/webhook/admint-campaign-generation`
- **Purpose**: Processes campaign data and generates AI content

### 2. Instagram Posting Workflow
- **File**: `instagram-posting.json`
- **Webhook**: `/webhook/admint-instagram-posting`
- **Purpose**: Handles automatic posting to social media platforms

## Setup Instructions

1. Start n8n using Docker Compose:
   ```bash
   docker-compose up -d
   ```

2. Access n8n at `http://localhost:5678`

3. Import workflows:
   - Go to Workflows → Import from File
   - Upload each JSON file from this directory

4. Configure credentials for:
   - Google Gemini API
   - Flux AI API
   - Instagram Basic Display API
   - WhatsApp Business API
   - Facebook Graph API

## Environment Variables Required

Set these in your n8n environment:

```env
GEMINI_API_KEY=your_gemini_api_key
FLUX_API_KEY=your_flux_api_key
INSTAGRAM_ACCESS_TOKEN=your_instagram_token
WHATSAPP_ACCESS_TOKEN=your_whatsapp_token
FACEBOOK_ACCESS_TOKEN=your_facebook_token
```

## Testing Webhooks

Test the webhooks using curl:

```bash
# Test Campaign Generation
curl -X POST http://localhost:5678/webhook/admint-campaign-generation \
  -H "Content-Type: application/json" \
  -d '{"action": "generate_campaign", "data": {...}}'

# Test Instagram Posting
curl -X POST http://localhost:5678/webhook/admint-instagram-posting \
  -H "Content-Type: application/json" \
  -d '{"action": "approve_and_post", "data": {...}}'
```