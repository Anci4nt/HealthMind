# HealthMind AI - API Setup Guide

## Overview
This guide helps you set up the API integrations for HealthMind AI website.

## 1. Gemini API Setup

### Get API Key:
1. Visit https://ai.google.dev/
2. Click "Get API Key"
3. Create a new API key in Google Cloud Console
4. Copy the key

### Update .env.local:
```
VITE_GEMINI_API_KEY=your-gemini-api-key-here
```

### Troubleshooting:
- If you get a 404 error, verify the API key is valid
- Make sure Gemini API is enabled in Google Cloud Console
- Check that the API key has necessary permissions

## 2. EmailJS Setup

### Create EmailJS Account:
1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Add your email service (Gmail, Outlook, etc.)

### Get Your Credentials:
1. **Public Key**: Go to Account → Public Key
2. **Service ID**: Go to Email Services → Create New Service (e.g., Gmail)
3. **Template ID**: Go to Email Templates → Create New Template

### Create Email Template:
In your EmailJS template, use these variables:
- `{{from_name}}` - User's name
- `{{from_email}}` - User's email
- `{{hospital}}` - Hospital name
- `{{message}}` - User's message
- `{{reply_to}}` - Reply email address

Example template content:
```
From: {{from_name}} ({{from_email}})
Hospital: {{hospital}}

Message:
{{message}}

---
Reply to: {{reply_to}}
```

### Update .env.local:
```
VITE_EMAILJS_PUBLIC_KEY=your-public-key
VITE_EMAILJS_SERVICE_ID=your-service-id
VITE_EMAILJS_TEMPLATE_ID=your-template-id
VITE_CONTACT_EMAIL=your-email@example.com
```

## 3. Current Demo Status

### Health Check Demo:
- ✅ Fallback responses enabled
- Forms accept symptom input and analysis requests
- Currently uses demo responses (real Gemini API optional)

### Contact Form:
- ✅ EmailJS integrated with fallback handling
- Forms accept name, email, hospital, and message
- Shows success message on submission

### Chatbot Widget:
- ✅ Fallback responses enabled
- Responds to questions about HealthMind services
- Uses Gemini API when available, fallback when not

## 4. Running the Project

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# The app will be available at http://localhost:5173/
```

## 5. Testing

- **Contact Form**: Fill in details and submit to test email integration
- **Health Check Demo**: Enter symptoms to test health analysis
- **Chatbot**: Click the chat button and ask questions about HealthMind

## Notes

- All APIs have fallback responses for demo purposes
- Keep your API keys secure - never commit them to git
- The .env.local file is already in .gitignore for safety
