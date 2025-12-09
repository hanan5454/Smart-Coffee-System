# Feedback Google Sheets Integration Guide

This guide shows you how to log user feedback from the dashboard to a Google Sheet using n8n.

## Step 1: Create Feedback Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Name it: **"Smart Coffee Feedback"**
4. In row 1, add these column headers:
   - `timestamp`
   - `rating`
   - `feedback`
   - `comments`
   - `received_at`

5. Copy the Sheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/YOUR_SHEET_ID_HERE/edit
   ```

## Step 2: Create n8n Webhook Workflow

### Option A: Add to Existing Workflow

1. Open your existing n8n workflow
2. Add a new **Webhook** node:
   - **Webhook URLs**: `feedback`
   - **HTTP Method**: POST
   - **Response Mode**: Respond Immediately
   - **Response Code**: 200

3. Connect the Webhook to a **Google Sheets** node:
   - **Operation**: Append
   - **Document ID**: Your feedback sheet ID
   - **Sheet Name**: Sheet1
   - **Columns**:
     - `timestamp`: `={{ $json.timestamp }}`
     - `rating`: `={{ $json.rating }}`
     - `feedback`: `={{ $json.feedback }}`
     - `comments`: `={{ $json.comments }}`
     - `received_at`: `={{ $json.receivedAt }}`

### Option B: Create Separate Workflow

Create a new workflow specifically for feedback:

```
[Webhook: /webhook/feedback] 
    ↓
[Google Sheets: Append to Feedback Sheet]
```

## Step 3: Get Your Webhook URL

After creating the webhook node:

1. Click on the Webhook node
2. Copy the **Production URL** (looks like: `https://your-n8n.app.n8n.cloud/webhook/feedback`)
3. Or for local testing: `http://localhost:5678/webhook/feedback`

## Step 4: Configure Mock Coffee API

The mock coffee API is already configured to forward feedback to n8n!

If you need to change the webhook URL, set an environment variable:

```bash
# Windows PowerShell
$env:N8N_FEEDBACK_WEBHOOK="http://localhost:5678/webhook/feedback"

# Or edit mock-coffee-api/server.js line with your webhook URL
```

## Step 5: Test the Integration

1. **Start the mock coffee API**:
   ```bash
   cd mock-coffee-api
   npm start
   ```

2. **Activate your n8n workflow** (make sure it's active, not just saved)

3. **Open the dashboard** at `http://localhost:8080`

4. **Submit feedback**:
   - Click the feedback button (💬 icon)
   - Give a rating (1-5 stars)
   - If rating < 4, select an issue and optionally add comments
   - Submit

5. **Check your Google Sheet** - you should see a new row with the feedback!

## Troubleshooting

### Feedback not appearing in Google Sheet?

1. **Check n8n workflow is active** (not just saved)
2. **Check webhook URL** in mock coffee API matches your n8n webhook
3. **Check Google Sheets credentials** are properly configured in n8n
4. **Check n8n execution logs** for errors
5. **Check mock coffee API console** for forwarding confirmation

### Mock Coffee API can't reach n8n?

If you see "Could not forward to n8n" in the console:
- This is optional - feedback still works locally
- Make sure n8n is running
- Check the webhook URL is correct
- For cloud n8n, make sure the URL is publicly accessible

## Demo Tips

For your professor demo:

1. **Show the feedback flow**:
   - Submit feedback with different ratings
   - Show low ratings (1-3) trigger the issue selection
   - Show high ratings (4-5) just say thank you

2. **Show the Google Sheet updating**:
   - Keep the Google Sheet open in another tab
   - After submitting feedback, refresh the sheet
   - Point out the automatic logging

3. **Show variety**:
   - Submit 3-4 different feedback entries
   - Mix of high and low ratings
   - Different issues selected
   - Some with comments, some without

## Example Feedback Data

Here's what the Google Sheet will look like:

| timestamp | rating | feedback | comments | received_at |
|-----------|--------|----------|----------|-------------|
| 2024-12-08T10:30:00.000Z | 5 | null | Great app! | 2024-12-08T10:30:01.234Z |
| 2024-12-08T10:35:00.000Z | 2 | not-accurate | Recommendation didn't match my needs | 2024-12-08T10:35:02.456Z |
| 2024-12-08T10:40:00.000Z | 4 | null | | 2024-12-08T10:40:03.789Z |

## Next Steps

Once this is working, you can:
- Create charts in Google Sheets to visualize feedback trends
- Add email notifications for low ratings
- Create a dashboard to monitor feedback in real-time
- Export feedback data for analysis
