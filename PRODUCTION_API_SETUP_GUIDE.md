# Production API Setup Guide

This guide provides step-by-step instructions for replacing mock implementations with real API integrations when you're ready to deploy the Smart Coffee Brewing System to production.

## Overview

The current system uses mock data for all external APIs, which is perfect for development and testing. When you're ready for production, you'll need to:

1. Set up Google Fit API access
2. Configure OpenWeatherMap API
3. Set up OpenAI API
4. Configure SMTP for email delivery
5. Update the n8n workflow nodes

**Estimated Setup Time:** 2-3 hours  
**Cost:** OpenAI API usage (~$0.002 per request), other APIs are free tier available

---

## Prerequisites

- n8n instance (local or cloud)
- Google account
- Credit card for OpenAI API (free credits available for new accounts)
- Email account with SMTP access

---

## 1. Google Fit API Setup

### 1.1 Create Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click "Create Project"
3. Name: "Smart Coffee System"
4. Click "Create"

### 1.2 Enable Google Fit API

1. In your project, go to "APIs & Services" → "Library"
2. Search for "Fitness API"
3. Click "Enable"

### 1.3 Create OAuth2 Credentials

1. Go to "APIs & Services" → "Credentials"
2. Click "Create Credentials" → "OAuth client ID"
3. Application type: "Web application"
4. Name: "n8n Smart Coffee"
5. Authorized redirect URIs:
   - `http://localhost:5678/rest/oauth2-credential/callback` (for local n8n)
   - Add your production n8n URL if deploying to cloud
6. Click "Create"
7. **Save the Client ID and Client Secret** - you'll need these for n8n

### 1.4 Configure OAuth Consent Screen

1. Go to "APIs & Services" → "OAuth consent screen"
2. User Type: "External" (unless you have Google Workspace)
3. Fill in required fields:
   - App name: "Smart Coffee System"
   - User support email: your email
   - Developer contact: your email
4. Scopes: Add these scopes:
   - `https://www.googleapis.com/auth/fitness.sleep.read`
   - `https://www.googleapis.com/auth/fitness.heart_rate.read`
5. Test users: Add your Google account email
6. Click "Save and Continue"

### 1.5 Set Up n8n Google Fit Credentials

1. In n8n, go to "Credentials" → "New"
2. Select "Google OAuth2 API"
3. Name: "Google Fit - Smart Coffee"
4. Client ID: paste from step 1.3
5. Client Secret: paste from step 1.3
6. Scopes: 
   ```
   https://www.googleapis.com/auth/fitness.sleep.read
   https://www.googleapis.com/auth/fitness.heart_rate.read
   ```
7. Click "Connect my account"
8. Sign in with your Google account
9. Grant permissions
10. Save credentials

---

## 2. OpenWeatherMap API Setup

### 2.1 Create Account

1. Go to [OpenWeatherMap](https://openweathermap.org/)
2. Click "Sign Up"
3. Create free account
4. Verify email

### 2.2 Get API Key

1. Log in to OpenWeatherMap
2. Go to "API keys" tab
3. Copy your default API key (or create a new one)
4. **Save this key** - you'll need it for n8n

### 2.3 Test API Key

Wait 10-15 minutes for API key activation, then test:

```bash
curl "https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric"
```

Should return weather data JSON.

### 2.4 Set Up n8n Credentials

1. In n8n, go to "Credentials" → "New"
2. Select "OpenWeatherMap API"
3. Name: "OpenWeatherMap - Smart Coffee"
4. API Key: paste from step 2.2
5. Save credentials

---

## 3. OpenAI API Setup

### 3.1 Create OpenAI Account

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Verify email and phone number

### 3.2 Add Payment Method

1. Go to "Settings" → "Billing"
2. Click "Add payment method"
3. Add credit card
4. Set usage limits (recommended: $10/month to start)

### 3.3 Create API Key

1. Go to "API keys"
2. Click "Create new secret key"
3. Name: "n8n Smart Coffee System"
4. **Copy and save the key immediately** - you won't see it again
5. Store securely (use password manager)

### 3.4 Set Up n8n Credentials

1. In n8n, go to "Credentials" → "New"
2. Select "OpenAI API"
3. Name: "OpenAI - Smart Coffee"
4. API Key: paste from step 3.3
5. Save credentials

### 3.5 Cost Estimation

- Model: GPT-3.5-turbo
- Cost: ~$0.002 per request
- Daily execution: ~$0.06/month
- Hourly execution: ~$1.50/month

---

## 4. Email SMTP Setup

### Option A: Gmail SMTP (Recommended for Testing)

#### 4.1 Enable 2-Factor Authentication

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Enable "2-Step Verification"

#### 4.2 Create App Password

1. Go to [App Passwords](https://myaccount.google.com/apppasswords)
2. Select app: "Mail"
3. Select device: "Other" → "n8n Smart Coffee"
4. Click "Generate"
5. **Copy the 16-character password**

#### 4.3 Set Up n8n Email Credentials

1. In n8n, go to "Credentials" → "New"
2. Select "SMTP"
3. Name: "Gmail SMTP - Smart Coffee"
4. Configuration:
   - User: your.email@gmail.com
   - Password: app password from step 4.2
   - Host: smtp.gmail.com
   - Port: 465
   - SSL/TLS: Yes
5. Save credentials

### Option B: Other Email Providers

**Outlook/Office 365:**
- Host: smtp.office365.com
- Port: 587
- TLS: Yes

**Yahoo Mail:**
- Host: smtp.mail.yahoo.com
- Port: 465 or 587
- SSL/TLS: Yes

**Custom SMTP:**
- Get settings from your email provider
- Usually found in email client setup documentation

---

## 5. Update n8n Workflow Nodes

Now that you have all credentials, update the workflow nodes:

### 5.1 Replace Mock Sleep Data Node

**Current Node:** "Mock Sleep Data" (Code node)

**Replace With:** HTTP Request node

**Configuration:**
- Method: POST
- URL: `https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate`
- Authentication: Use "Google Fit - Smart Coffee" credentials
- Headers:
  - Content-Type: application/json
- Body (JSON):
```json
{
  "aggregateBy": [{
    "dataTypeName": "com.google.sleep.segment"
  }],
  "bucketByTime": { "durationMillis": 86400000 },
  "startTimeMillis": "{{ $now.minus({days: 1}).toMillis() }}",
  "endTimeMillis": "{{ $now.toMillis() }}"
}
```

**Add Function Node After:** Parse sleep data
```javascript
const data = $input.first().json;
const sleepSegments = data.bucket[0]?.dataset[0]?.point || [];

let totalSleepMinutes = 0;
for (const point of sleepSegments) {
  const startTime = parseInt(point.startTimeNanos) / 1000000;
  const endTime = parseInt(point.endTimeNanos) / 1000000;
  const durationMs = endTime - startTime;
  totalSleepMinutes += durationMs / 60000;
}

return [{
  json: {
    sleepDuration: Math.round(totalSleepMinutes)
  }
}];
```

### 5.2 Replace Mock Heart Rate Node

**Current Node:** "Mock Heart Rate" (Code node)

**Replace With:** HTTP Request node

**Configuration:**
- Method: POST
- URL: `https://www.googleapis.com/fitness/v1/users/me/dataset:aggregate`
- Authentication: Use "Google Fit - Smart Coffee" credentials
- Headers:
  - Content-Type: application/json
- Body (JSON):
```json
{
  "aggregateBy": [{
    "dataTypeName": "com.google.heart_rate.bpm",
    "dataSourceId": "derived:com.google.heart_rate.bpm:com.google.android.gms:resting_heart_rate<-merge_heart_rate_bpm"
  }],
  "bucketByTime": { "durationMillis": 86400000 },
  "startTimeMillis": "{{ $now.minus({days: 1}).toMillis() }}",
  "endTimeMillis": "{{ $now.toMillis() }}"
}
```

**Add Function Node After:** Parse heart rate data
```javascript
const data = $input.first().json;
const heartRatePoints = data.bucket[0]?.dataset[0]?.point || [];

if (heartRatePoints.length === 0) {
  throw new Error('No heart rate data available');
}

// Get the most recent resting heart rate
const latestPoint = heartRatePoints[heartRatePoints.length - 1];
const restingHeartRate = latestPoint.value[0].fpVal;

return [{
  json: {
    restingHeartRate: Math.round(restingHeartRate)
  }
}];
```

### 5.3 Replace Mock Weather Node

**Current Node:** "Mock Weather Data" (Code node)

**Replace With:** HTTP Request node

**Configuration:**
- Method: GET
- URL: `https://api.openweathermap.org/data/2.5/weather`
- Authentication: Use "OpenWeatherMap - Smart Coffee" credentials
- Query Parameters:
  - q: `{{ $env.LOCATION }}` (e.g., "London,UK")
  - units: metric
  - appid: `{{ $credentials.apiKey }}`

**Add Function Node After:** Parse weather data
```javascript
const data = $input.first().json;

return [{
  json: {
    temperature: Math.round(data.main.temp),
    condition: data.weather[0].main
  }
}];
```

### 5.4 Replace Mock OpenAI Node

**Current Node:** "Mock OpenAI Response" (Code node)

**Replace With:** OpenAI node (native n8n node)

**Configuration:**
- Resource: Message
- Operation: Create
- Model: gpt-3.5-turbo
- Authentication: Use "OpenAI - Smart Coffee" credentials
- Messages:
  - Role: system
  - Content: "You are a personal performance coach providing coffee recommendations based on health and weather data. Respond in JSON format with fields: email_body and coffee_recommendation."
  - Role: user
  - Content: `{{ $json.prompt }}`
- Options:
  - Response Format: json_object
  - Temperature: 0.7

**Add Function Node After:** Parse OpenAI response
```javascript
const response = $input.first().json;
const content = JSON.parse(response.choices[0].message.content);

return [{
  json: {
    email_body: content.email_body,
    coffee_recommendation: content.coffee_recommendation
  }
}];
```

### 5.5 Configure Email Node

**Current Node:** May not exist or be disabled

**Add/Update:** Email Send node

**Configuration:**
- From Email: your.email@gmail.com
- To Email: `{{ $env.USER_EMAIL }}` (set in n8n environment variables)
- Subject: "Your Personalized Coffee Recommendation ☕"
- Email Type: HTML
- Text: `{{ $json.email_body }}`
- Authentication: Use "Gmail SMTP - Smart Coffee" credentials

---

## 6. Environment Variables

Set these in n8n (Settings → Environment Variables):

```bash
# Location for weather data
LOCATION=London,UK

# User email for notifications
USER_EMAIL=your.email@example.com

# Coffee machine API endpoint (if different from localhost)
COFFEE_API_URL=http://localhost:3000/v1/prepare
```

---

## 7. Testing Real APIs

### 7.1 Test Individual Nodes

1. Open workflow in n8n
2. Click "Execute Node" on each updated node
3. Verify output data structure matches expected format
4. Check for authentication errors

### 7.2 Test Complete Workflow

1. Click "Execute Workflow"
2. Monitor execution
3. Check each node's output
4. Verify email received
5. Check coffee machine API logs

### 7.3 Common Issues

**Google Fit: No Data**
- Ensure you have Google Fit app installed on phone
- Sync data from fitness tracker
- Check date range in API request

**OpenWeatherMap: 401 Unauthorized**
- Wait 10-15 minutes after creating API key
- Verify API key is correct
- Check account is activated

**OpenAI: Rate Limit**
- Check billing settings
- Verify payment method is valid
- Review usage limits

**Email: Authentication Failed**
- For Gmail, ensure app password is used (not regular password)
- Verify 2FA is enabled
- Check SMTP settings match provider requirements

---

## 8. Production Deployment Checklist

- [ ] All API credentials created and tested
- [ ] n8n credentials configured
- [ ] Mock nodes replaced with real API nodes
- [ ] Environment variables set
- [ ] Individual nodes tested successfully
- [ ] Complete workflow tested end-to-end
- [ ] Email delivery confirmed
- [ ] Coffee machine API responding
- [ ] Error handling tested (disconnect APIs and verify graceful failure)
- [ ] Schedule trigger configured (e.g., daily at 7 AM)
- [ ] Monitoring/alerting set up for workflow failures
- [ ] API usage limits configured (especially OpenAI)
- [ ] Backup workflow exported and saved

---

## 9. Cost Management

### Monthly Cost Estimates

**Free Tier:**
- Google Fit API: Free (25,000 requests/day)
- OpenWeatherMap: Free (1,000 requests/day)
- Gmail SMTP: Free

**Paid:**
- OpenAI GPT-3.5-turbo: ~$0.06/month (daily execution)

**Total:** ~$0.06 - $2/month depending on execution frequency

### Cost Optimization Tips

1. **Cache weather data:** Only fetch once per hour
2. **Batch requests:** Combine multiple days of health data
3. **Use GPT-3.5-turbo:** Much cheaper than GPT-4
4. **Set usage limits:** Configure OpenAI spending limits
5. **Monitor usage:** Check API dashboards weekly

---

## 10. Maintenance

### Weekly Tasks
- Check workflow execution logs
- Verify email delivery
- Review API usage and costs

### Monthly Tasks
- Rotate API keys (security best practice)
- Review and optimize prompts
- Check for API updates or deprecations
- Backup workflow configuration

### Quarterly Tasks
- Review API costs and optimize
- Update dependencies
- Test disaster recovery procedures

---

## 11. Rollback to Mocks

If you need to revert to mock data:

1. Open workflow in n8n
2. Replace API nodes with original Code nodes
3. Use the mock implementations from `n8n-workflow-enhanced.json`
4. Test workflow execution
5. No credentials needed

---

## Support Resources

- **Google Fit API:** https://developers.google.com/fit
- **OpenWeatherMap:** https://openweathermap.org/api
- **OpenAI:** https://platform.openai.com/docs
- **n8n Documentation:** https://docs.n8n.io
- **n8n Community:** https://community.n8n.io

---

## Security Best Practices

1. **Never commit credentials** to version control
2. **Use environment variables** for sensitive data
3. **Rotate API keys** regularly (every 90 days)
4. **Set usage limits** on all paid APIs
5. **Enable 2FA** on all accounts
6. **Use app passwords** instead of account passwords
7. **Monitor API usage** for unusual activity
8. **Backup credentials** securely (password manager)

---

## Next Steps

After completing this setup:

1. Run integration tests from `INTEGRATION_TESTING.md`
2. Configure scheduled execution (daily at 7 AM)
3. Set up monitoring and alerting
4. Document any custom configurations
5. Train users on the system

Your Smart Coffee Brewing System is now production-ready! ☕
