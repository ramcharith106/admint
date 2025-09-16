# Setting Up API Credentials in n8n

This guide will help you set up the necessary API credentials in your n8n instance for ADMINT.

## 1. Google Gemini API

1. **Get API Key**:
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key

2. **Add to n8n**:
   - In n8n, go to **Settings** → **Credentials**
   - Click **New Credential**
   - Select **HTTP Header Auth**
   - Name: `Gemini API Key`
   - Header Name: `x-goog-api-key`
   - Header Value: `your_gemini_api_key`
   - Save

## 2. Flux AI API

1. **Get API Key**:
   - Go to [Flux AI](https://flux.ai)
   - Sign up and get your API key

2. **Add to n8n**:
   - In n8n, go to **Settings** → **Credentials**
   - Click **New Credential**
   - Select **HTTP Header Auth**
   - Name: `Flux AI API Key`
   - Header Name: `Authorization`
   - Header Value: `Bearer your_flux_api_key`
   - Save

## 3. Instagram Access Token

1. **Get Access Token**:
   - Create a Facebook Developer account
   - Create an app in the Facebook Developer Console
   - Set up Instagram Basic Display API
   - Generate a long-lived access token

2. **Add to n8n**:
   - In n8n, go to **Settings** → **Credentials**
   - Click **New Credential**
   - Select **HTTP Header Auth**
   - Name: `Instagram Access Token`
   - Header Name: `Authorization`
   - Header Value: `Bearer your_instagram_token`
   - Save

## 4. WhatsApp Business API

1. **Get Access Token**:
   - Set up a WhatsApp Business account
   - Register for the WhatsApp Business API
   - Generate an access token

2. **Add to n8n**:
   - In n8n, go to **Settings** → **Credentials**
   - Click **New Credential**
   - Select **HTTP Header Auth**
   - Name: `WhatsApp Access Token`
   - Header Name: `Authorization`
   - Header Value: `Bearer your_whatsapp_token`
   - Save

## 5. Facebook Graph API

1. **Get Access Token**:
   - Use the same Facebook Developer account
   - Generate a Page Access Token with posting permissions

2. **Add to n8n**:
   - In n8n, go to **Settings** → **Credentials**
   - Click **New Credential**
   - Select **HTTP Header Auth**
   - Name: `Facebook Access Token`
   - Header Name: `Authorization`
   - Header Value: `Bearer your_facebook_token`
   - Save

## Testing Your Credentials

After setting up all credentials, you should test them:

1. Go to the Campaign Generation workflow
2. Click on the HTTP Request nodes
3. Click "Test" to verify the credentials work
4. Check the execution results

If you encounter any errors, verify your API keys and tokens are correct and have the necessary permissions.