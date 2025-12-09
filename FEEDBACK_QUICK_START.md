# Quick Start: Feedback to Google Sheets

## 5-Minute Setup

### 1. Create Google Sheet (2 minutes)

1. Go to Google Sheets → New Spreadsheet
2. Name it: "Smart Coffee Feedback"
3. Add headers in row 1: `timestamp`, `rating`, `feedback`, `comments`, `received_at`
4. Copy the Sheet ID from URL

### 2. Import n8n Workflow (1 minute)

1. Open n8n
2. Click "+" → "Import from File"
3. Select `n8n-feedback-workflow.json`
4. Update the Google Sheets node:
   - Set your Sheet ID
   - Select your Google Sheets credentials
5. **Activate the workflow** (toggle switch at top)

### 3. Get Webhook URL (30 seconds)

1. Click the "Webhook - Feedback" node
2. Copy the **Production URL** (e.g., `http://localhost:5678/webhook/feedback`)

### 4. Test It (1 minute)

1. Make sure mock coffee API is running: `cd mock-coffee-api && npm start`
2. Open dashboard: `http://localhost:8080`
3. Click feedback button (💬)
4. Submit a rating
5. Check your Google Sheet - new row should appear!

## That's It!

Now every time someone submits feedback on the dashboard, it automatically logs to your Google Sheet.

## For Your Demo

Show your professor:
1. The dashboard with the feedback button
2. Submit 2-3 different feedback entries (mix of ratings)
3. Open the Google Sheet and show the logged data
4. Explain the flow: Dashboard → Mock API → n8n → Google Sheets

This demonstrates:
- ✅ User feedback collection
- ✅ API integration
- ✅ Workflow automation
- ✅ Data persistence
- ✅ Real-time logging
