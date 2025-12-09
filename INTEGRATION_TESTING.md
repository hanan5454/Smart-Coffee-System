# Integration Testing Guide

Complete step-by-step guide for testing the Smart Coffee Brewing System end-to-end.

## Prerequisites

- Node.js installed (v14 or higher)
- n8n installed (`npm install -g n8n`)
- A web browser
- API keys for testing (optional for mock testing)

## Test Environment Setup

### 1. Start Mock Coffee Machine API

```bash
cd mock-coffee-api
npm install
npm start
```

**Expected Output:**
```
═══════════════════════════════════════════
☕  Mock Coffee Machine API
═══════════════════════════════════════════
🚀 Server running on http://localhost:3000
📡 Endpoint: POST /v1/prepare
💚 Health check: GET /health
═══════════════════════════════════════════
```

**Verification:**
```bash
curl http://localhost:3000/health
```

Should return: `{"status":"ok","message":"Coffee machine API is running"}`

### 2. Start n8n

In a new terminal:

```bash
n8n start
```

**Expected Output:**
```
n8n ready on http://localhost:5678
```

Navigate to `http://localhost:5678` in your browser.

### 3. Open Dashboard

In a new terminal:

```bash
cd dashboard
python -m http.server 8080
```

Navigate to `http://localhost:8080` in your browser.

## Integration Test Checklist

### Phase 1: Mock API Verification

- [ ] **1.1** Coffee machine API is running on port 3000
- [ ] **1.2** Health endpoint returns status "ok"
- [ ] **1.3** Test POST endpoint with curl:
  ```bash
  curl -X POST http://localhost:3000/v1/prepare \
    -H "Content-Type: application/json" \
    -d '{"command":"START_PREP","recipe_name":"Espresso"}'
  ```
- [ ] **1.4** Verify response contains `"status":"brewing"` and `"recipe":"Espresso"`
- [ ] **1.5** Check terminal logs show the brewing command

### Phase 2: n8n Workflow Import

- [ ] **2.1** Open n8n at `http://localhost:5678`
- [ ] **2.2** Click "Import from File" or create new workflow
- [ ] **2.3** Import the workflow JSON (when created)
- [ ] **2.4** Verify all nodes are present:
  - Schedule Trigger
  - Google Fit nodes (or mock HTTP nodes)
  - OpenWeatherMap node (or mock)
  - OpenAI node (or mock)
  - Email node
  - Coffee Machine POST node
- [ ] **2.5** Check all connections between nodes are intact

### Phase 3: Configure Mock Data in n8n

For testing without real APIs, configure mock HTTP nodes:

#### Mock Google Fit Sleep Data
- [ ] **3.1** Replace Google Fit node with HTTP Request node
- [ ] **3.2** Method: GET
- [ ] **3.3** URL: Use webhook.site or local mock server
- [ ] **3.4** Response Data (in Function node):
  ```javascript
  return [{
    json: {
      sleepDuration: 450  // 7.5 hours
    }
  }];
  ```

#### Mock Google Fit Heart Rate Data
- [ ] **3.5** Replace heart rate node with Function node
- [ ] **3.6** Response Data:
  ```javascript
  return [{
    json: {
      restingHeartRate: 72
    }
  }];
  ```

#### Mock OpenWeatherMap Data
- [ ] **3.7** Replace weather node with Function node
- [ ] **3.8** Response Data:
  ```javascript
  return [{
    json: {
      temperature: 22,
      condition: "Clear"
    }
  }];
  ```

#### Mock OpenAI Response
- [ ] **3.9** Replace OpenAI node with Function node
- [ ] **3.10** Response Data:
  ```javascript
  return [{
    json: {
      email_body: "Good morning! You had a great night's sleep with 7.5 hours and your resting heart rate is excellent at 72 BPM. The weather is pleasant at 22°C. This is a perfect day for a quality caffeinated beverage to enhance your already great start!",
      coffee_recommendation: "Espresso"
    }
  }];
  ```

#### Configure Coffee Machine Node
- [ ] **3.11** Set URL to `http://localhost:3000/v1/prepare`
- [ ] **3.12** Method: POST
- [ ] **3.13** Body Content Type: JSON
- [ ] **3.14** Body:
  ```json
  {
    "command": "START_PREP",
    "recipe_name": "{{ $json.coffee_recommendation }}"
  }
  ```

### Phase 4: Execute Workflow

- [ ] **4.1** Click "Execute Workflow" button in n8n
- [ ] **4.2** Wait for execution to complete
- [ ] **4.3** Verify all nodes show green checkmarks
- [ ] **4.4** Check each node's output data
- [ ] **4.5** Verify no error messages appear

### Phase 5: Verify Email Output

- [ ] **5.1** Check email inbox (if using real SMTP)
- [ ] **5.2** Verify email subject: "Your Personalized Coffee Recommendation"
- [ ] **5.3** Verify email body contains the recommendation message
- [ ] **5.4** Check email formatting is correct

**For testing without real email:**
- [ ] **5.5** Use n8n's "Send to Webhook" node instead
- [ ] **5.6** Or check the Email node's output in n8n UI

### Phase 6: Verify Coffee Machine API

- [ ] **6.1** Check coffee machine API terminal logs
- [ ] **6.2** Verify log shows:
  ```
  ☕ Coffee Machine Command Received:
     Command: START_PREP
     Recipe: Espresso
     Status: Brewing started...
  ```
- [ ] **6.3** Check n8n Coffee Machine node output
- [ ] **6.4** Verify response contains:
  ```json
  {
    "status": "brewing",
    "recipe": "Espresso",
    "timestamp": "...",
    "estimated_time": "2 minutes"
  }
  ```

### Phase 7: Verify Dashboard

- [ ] **7.1** Open dashboard at `http://localhost:8080`
- [ ] **7.2** Verify health metrics display correctly:
  - Sleep Duration: 450 minutes
  - Resting Heart Rate: 72 BPM
- [ ] **7.3** Verify weather data displays:
  - Temperature: 22°C
  - Condition: Clear
- [ ] **7.4** Verify recommendation displays: "Espresso"
- [ ] **7.5** Verify recommendation message is shown
- [ ] **7.6** Check API status indicator shows "Online" (green)
- [ ] **7.7** Click "Brew Now" button
- [ ] **7.8** Verify success message appears
- [ ] **7.9** Check coffee machine API logs for new brewing command

### Phase 8: Test Edge Cases

#### Test Case 1: Poor Sleep (< 420 min)
- [ ] **8.1** Update mock sleep data to 380 minutes
- [ ] **8.2** Execute workflow
- [ ] **8.3** Verify recommendation is "Decaf" or "Herbal Tea"
- [ ] **8.4** Verify tone is URGENT in message

#### Test Case 2: High Heart Rate (> 85 BPM)
- [ ] **8.5** Update mock heart rate to 90 BPM
- [ ] **8.6** Execute workflow
- [ ] **8.7** Verify recommendation is "Decaf" or "Herbal Tea"
- [ ] **8.8** Verify tone is URGENT in message

#### Test Case 3: Hot Weather (> 25°C)
- [ ] **8.9** Update mock temperature to 28°C
- [ ] **8.10** Execute workflow
- [ ] **8.11** Verify recommendation includes "Iced" prefix
- [ ] **8.12** Example: "Iced Espresso" or "Iced Herbal Tea"

#### Test Case 4: Combined Conditions
- [ ] **8.13** Set sleep=380, heartRate=90, temp=28
- [ ] **8.14** Execute workflow
- [ ] **8.15** Verify recommendation is "Iced Decaf" or "Iced Herbal Tea"
- [ ] **8.16** Verify URGENT tone

### Phase 9: Error Handling Tests

#### Test API Failure
- [ ] **9.1** Stop coffee machine API
- [ ] **9.2** Execute workflow
- [ ] **9.3** Verify workflow continues (doesn't crash)
- [ ] **9.4** Verify error is logged in n8n
- [ ] **9.5** Verify email still sends (if configured)

#### Test Invalid Data
- [ ] **9.6** Set sleep duration to -10 (invalid)
- [ ] **9.7** Execute workflow
- [ ] **9.8** Verify validation catches the error
- [ ] **9.9** Verify appropriate error handling

### Phase 10: Workflow Export/Import

- [ ] **10.1** Export workflow from n8n (Settings → Download)
- [ ] **10.2** Save as `smart-coffee-workflow.json`
- [ ] **10.3** Create new blank workflow
- [ ] **10.4** Import the saved JSON
- [ ] **10.5** Verify all nodes recreated correctly
- [ ] **10.6** Verify all connections intact
- [ ] **10.7** Verify credentials are referenced (not embedded)
- [ ] **10.8** Execute imported workflow
- [ ] **10.9** Verify it works identically to original

## Mock Data Sets

### Scenario 1: Optimal Conditions (Espresso)
```json
{
  "health": {
    "sleepDuration": 450,
    "restingHeartRate": 72
  },
  "weather": {
    "temperature": 22,
    "condition": "Clear"
  },
  "expected": {
    "tone": "OPTIMISTIC",
    "beverage": "Espresso",
    "modifier": "hot"
  }
}
```

### Scenario 2: Poor Sleep (Decaf)
```json
{
  "health": {
    "sleepDuration": 380,
    "restingHeartRate": 75
  },
  "weather": {
    "temperature": 20,
    "condition": "Cloudy"
  },
  "expected": {
    "tone": "URGENT",
    "beverage": "Decaf",
    "modifier": "hot"
  }
}
```

### Scenario 3: High Heart Rate (Herbal Tea)
```json
{
  "health": {
    "sleepDuration": 450,
    "restingHeartRate": 92
  },
  "weather": {
    "temperature": 18,
    "condition": "Rainy"
  },
  "expected": {
    "tone": "URGENT",
    "beverage": "Herbal Tea",
    "modifier": "hot"
  }
}
```

### Scenario 4: Hot Weather (Iced Americano)
```json
{
  "health": {
    "sleepDuration": 480,
    "restingHeartRate": 68
  },
  "weather": {
    "temperature": 32,
    "condition": "Sunny"
  },
  "expected": {
    "tone": "OPTIMISTIC",
    "beverage": "Americano",
    "modifier": "iced"
  }
}
```

### Scenario 5: Worst Case (Iced Herbal Tea)
```json
{
  "health": {
    "sleepDuration": 360,
    "restingHeartRate": 95
  },
  "weather": {
    "temperature": 35,
    "condition": "Hot"
  },
  "expected": {
    "tone": "URGENT",
    "beverage": "Herbal Tea",
    "modifier": "iced"
  }
}
```

### Scenario 6: Boundary Values
```json
{
  "health": {
    "sleepDuration": 420,
    "restingHeartRate": 85
  },
  "weather": {
    "temperature": 25,
    "condition": "Partly Cloudy"
  },
  "expected": {
    "tone": "OPTIMISTIC",
    "beverage": "Espresso",
    "modifier": "hot"
  }
}
```

## Troubleshooting

### Coffee Machine API Not Responding
```bash
# Check if port 3000 is in use
netstat -an | grep 3000

# Kill process on port 3000 (if needed)
# Windows: netstat -ano | findstr :3000
# Then: taskkill /PID <PID> /F

# Restart API
cd mock-coffee-api
npm start
```

### n8n Workflow Fails
- Check node configurations
- Verify all URLs are correct
- Check credentials are set up
- Review error messages in node output
- Check n8n logs in terminal

### Dashboard Not Loading
- Verify web server is running on port 8080
- Check browser console for errors
- Verify CORS is enabled on coffee machine API
- Try different browser

### Email Not Sending
- Verify SMTP credentials
- Check spam folder
- Use webhook for testing instead
- Review n8n email node logs

## Success Criteria

All tests pass when:
- ✓ Mock API responds correctly
- ✓ n8n workflow executes without errors
- ✓ All nodes show green checkmarks
- ✓ Email contains correct recommendation
- ✓ Coffee machine API logs show brewing command
- ✓ Dashboard displays all data correctly
- ✓ "Brew Now" button triggers API successfully
- ✓ Edge cases produce expected recommendations
- ✓ Error handling works gracefully
- ✓ Workflow export/import preserves functionality

## Next Steps

After successful integration testing:
1. Replace mock nodes with real API integrations
2. Set up production credentials
3. Configure scheduled execution
4. Deploy to production n8n instance
5. Monitor workflow executions
6. Set up alerting for failures
