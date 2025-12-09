# Smart Coffee System - Demo Guide

This guide will walk you through a complete demonstration of the Smart Coffee Brewing System for your assignment.

## 🎯 Demo Overview

You'll demonstrate:
1. Mock Coffee Machine API running
2. n8n workflow execution with different scenarios
3. Web dashboard displaying recommendations
4. Error handling and validation
5. Test scenarios proving the recommendation logic

**Total Demo Time**: ~10-15 minutes

---

## 📋 Pre-Demo Checklist

Before starting your demo, ensure:
- [ ] Node.js is installed
- [ ] n8n is installed (`npm install -g n8n`)
- [ ] All project files are in place
- [ ] Terminal/command prompt is ready
- [ ] Browser is ready (Chrome/Firefox recommended)

---

## 🚀 Demo Script

### Part 1: Start the Mock Coffee Machine API (2 minutes)

**What you're showing**: The backend API that receives brewing commands.

1. Open a terminal in the project directory
2. Navigate to the mock API folder:
   ```bash
   cd mock-coffee-api
   ```

3. Install dependencies (if not already done):
   ```bash
   npm install
   ```

4. Start the server:
   ```bash
   npm start
   ```

5. **Point out to audience**:
   - Server is running on `http://localhost:3000`
   - It has a `/v1/prepare` endpoint for brewing commands
   - It has a `/health` endpoint for status checks

6. Test the API (in a new terminal):
   ```bash
   curl -X POST http://localhost:3000/v1/prepare -H "Content-Type: application/json" -d "{\"command\":\"START_PREP\",\"recipe_name\":\"Espresso\"}"
   ```

7. **Show the response** in the terminal - you should see brewing confirmation

**Keep this terminal open and visible during the demo!**

---

### Part 2: Start n8n and Import Workflow (3 minutes)

**What you're showing**: The workflow automation platform.

1. Open a **new terminal** in the project directory

2. Start n8n:
   ```bash
   n8n start
   ```

3. Wait for n8n to start (you'll see "Editor is now accessible via:")

4. Open browser and go to: `http://localhost:5678`

5. **Import the enhanced workflow**:
   - Click "Add workflow" or the "+" button
   - Click the "..." menu (top right)
   - Select "Import from File"
   - Choose `n8n-workflow-enhanced.json`
   - Click "Import"

6. **Point out to audience**:
   - This is the complete workflow with all nodes
   - Mock data nodes (no real APIs needed)
   - Validation nodes (green checkmarks)
   - Error handler (red alert icon)
   - Test scenarios (yellow test icons)

---

### Part 3: Execute Main Workflow (3 minutes)

**What you're showing**: Normal execution with good health metrics.

1. **Explain the scenario**:
   - Sleep: 450 minutes (7.5 hours) - GOOD
   - Heart Rate: 72 BPM - NORMAL
   - Temperature: 22°C - MODERATE
   - **Expected**: OPTIMISTIC tone, Espresso/Americano

2. Click "Execute Workflow" button (top right)

3. **Walk through the execution**:
   - Point to each node as it executes (they turn green)
   - Show the data flow from left to right
   - Highlight the validation nodes passing
   - Show the prompt construction
   - Show the mock OpenAI response

4. **Click on "Display Results" node** to show output:
   - Point out the recommendation
   - Read the email body (should be optimistic)
   - Show the coffee recommendation

5. **Check the Coffee Machine API terminal**:
   - Show that it received the brewing command
   - Point out the recipe name matches the recommendation

**Key Point**: "The system analyzed the health data and determined the user is well-rested, so it recommended a caffeinated beverage."

---

### Part 4: Test Scenario A - URGENT Conditions (2 minutes)

**What you're showing**: System handles poor health metrics correctly.

1. **Explain the scenario**:
   - Sleep: 360 minutes (6 hours) - LOW (< 7 hours)
   - Heart Rate: 92 BPM - HIGH (> 85 BPM)
   - Temperature: 20°C - MODERATE
   - **Expected**: URGENT tone, Decaf/Herbal Tea

2. **Modify the Mock Sleep Data node**:
   - Double-click "Mock Sleep Data" node
   - Change `sleepDuration: 450` to `sleepDuration: 360`
   - Click "Save"

3. **Modify the Mock Heart Rate node**:
   - Double-click "Mock Heart Rate" node
   - Change `restingHeartRate: 72` to `restingHeartRate: 92`
   - Click "Save"

4. Click "Execute Workflow" again

5. **Show the results**:
   - Click "Display Results" node
   - Point out the URGENT tone in the message
   - Show it recommends Decaf or Herbal Tea
   - Explain: "The system detected poor sleep and elevated heart rate, so it's protecting the user from more caffeine"

6. **Check Coffee Machine API terminal** - shows the decaf/herbal tea command

---

### Part 5: Test Scenario C - Hot Weather (2 minutes)

**What you're showing**: Temperature-based modifications.

1. **Explain the scenario**:
   - Sleep: 450 minutes - GOOD
   - Heart Rate: 72 BPM - NORMAL
   - Temperature: 32°C - HOT (> 25°C)
   - **Expected**: OPTIMISTIC tone, ICED Espresso/Americano

2. **Reset health data** (if you changed it):
   - Mock Sleep Data: `sleepDuration: 450`
   - Mock Heart Rate: `restingHeartRate: 72`

3. **Modify the Mock Weather Data node**:
   - Double-click "Mock Weather Data" node
   - Change `temperature: 22` to `temperature: 32`
   - Click "Save"

4. Click "Execute Workflow"

5. **Show the results**:
   - Point out it still recommends Espresso/Americano (good health)
   - BUT it adds "Iced" modifier
   - Explain: "The system adapts to weather - on hot days, it recommends iced versions"

---

### Part 6: Demonstrate Error Handling (2 minutes)

**What you're showing**: System handles invalid data gracefully.

1. **Explain**: "Let's see what happens with invalid data"

2. **Modify Mock Sleep Data to be invalid**:
   - Double-click "Mock Sleep Data" node
   - Change to:
     ```javascript
     return [{
       json: {
         sleepDuration: -10  // INVALID - negative value
       }
     }];
     ```
   - Click "Save"

3. Click "Execute Workflow"

4. **Show what happens**:
   - The validation node catches the error (turns red/orange)
   - Click on "✅ Validate Health Data" node
   - Show the error message
   - Click on "🚨 Error Handler" node
   - Show the detailed error report with suggestions

5. **Explain**: "The system validates all data and provides helpful error messages instead of crashing"

6. **Reset the data** to valid values before continuing

---

### Part 7: Show the Web Dashboard (2 minutes)

**What you're showing**: User-facing interface.

1. Open a **new terminal** in the project directory

2. Navigate to frontend:
   ```bash
   cd frontend
   ```

3. Start a simple HTTP server:
   - **Python 3**: `python -m http.server 8080`
   - **Python 2**: `python -m SimpleHTTPServer 8080`
   - **Node.js**: `npx http-server -p 8080`

4. Open browser to: `http://localhost:8080`

5. **Walk through the dashboard**:
   - Point out the health metrics display
   - Point out the weather data
   - Point out the recommendation card
   - Show the API status indicator (should be green/online)

6. **Click "Brew Now" button**:
   - Show the success message
   - Check the Coffee Machine API terminal
   - Show it received the command

7. **Explain**: "This is what the end user would see - a simple dashboard showing their personalized recommendation with one-click brewing"

---

### Part 8: Show the Test Suite (Optional - 2 minutes)

**What you're showing**: Automated testing built into the workflow.

1. In n8n, scroll down to see the test nodes (yellow icons)

2. **Explain the test scenarios**:
   - Test A: URGENT conditions
   - Test B: OPTIMISTIC conditions  
   - Test C: ICED modifier

3. **Point out the Test Validator node**:
   - Explain it automatically checks if recommendations match expected behavior
   - This proves the logic is working correctly

4. **Optional**: Execute one of the test scenarios to show it validates correctly

---

## 🎬 Demo Wrap-Up

### Summary Points to Emphasize

1. **Health-Aware**: System analyzes sleep and heart rate to make safe recommendations
2. **Weather-Adaptive**: Adjusts for temperature (iced drinks on hot days)
3. **Robust**: Validates all data and handles errors gracefully
4. **Automated**: From data collection to brewing, fully automated
5. **Tested**: Built-in test scenarios prove the logic works

### Architecture Highlights

- **n8n Workflow**: Orchestrates everything
- **Mock APIs**: Simulate real services (Google Fit, OpenWeatherMap, OpenAI)
- **Validation**: Every data point is validated
- **Error Handling**: Comprehensive error handling with helpful messages
- **Testing**: Automated test scenarios built into the workflow

### Real-World Deployment

Explain: "In production, you would:
- Replace mock nodes with real API integrations
- Set up scheduled execution (e.g., daily at 7 AM)
- Configure email delivery
- Connect to actual smart coffee machine
- Add monitoring and alerting"

---

## 🐛 Troubleshooting

### Coffee Machine API Not Responding
- Check if server is running on port 3000
- Verify no other service is using port 3000
- Restart the server

### n8n Workflow Fails
- Check all nodes are connected
- Verify mock data is valid
- Check browser console for errors

### Dashboard Not Loading
- Verify HTTP server is running on port 8080
- Check if Coffee Machine API is running
- Hard refresh: Ctrl+Shift+R (Cmd+Shift+R on Mac)

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

---

## 📊 Demo Checklist

Use this during your demo:

- [ ] Coffee Machine API started and visible
- [ ] n8n started and workflow imported
- [ ] Main workflow executed successfully
- [ ] URGENT scenario demonstrated
- [ ] Hot weather scenario demonstrated
- [ ] Error handling demonstrated
- [ ] Dashboard shown and brew button clicked
- [ ] Test suite explained
- [ ] Architecture explained
- [ ] Questions answered

---

## 🎓 Assignment Talking Points

### Requirements Coverage
- ✅ All 6 requirements implemented
- ✅ 25+ acceptance criteria validated
- ✅ Formal specification (EARS format)

### Design Quality
- ✅ 11 correctness properties defined
- ✅ Comprehensive error handling
- ✅ Modular architecture
- ✅ Clear data flow

### Implementation
- ✅ Fully functional workflow
- ✅ Mock APIs for testing
- ✅ Web dashboard
- ✅ Built-in test scenarios
- ✅ Validation and error handling

### Testing
- ✅ In-workflow test scenarios
- ✅ Validation at every step
- ✅ Error handling tested
- ✅ Integration testing guide

---

## 💡 Tips for a Great Demo

1. **Practice First**: Run through the demo at least once before presenting
2. **Keep Terminals Visible**: Show the Coffee Machine API receiving commands
3. **Explain As You Go**: Don't just click - explain what's happening
4. **Show the Flow**: Point to nodes as they execute
5. **Highlight Validation**: Emphasize the error handling and validation
6. **Be Ready for Questions**: Know your requirements and design documents
7. **Have Backup**: If something fails, explain what should happen

---

## 📞 Quick Reference

**Coffee Machine API**: http://localhost:3000
**n8n**: http://localhost:5678
**Dashboard**: http://localhost:8080

**Key Files**:
- Requirements: `.kiro/specs/smart-coffee-workflow/requirements.md`
- Design: `.kiro/specs/smart-coffee-workflow/design.md`
- Tasks: `.kiro/specs/smart-coffee-workflow/tasks.md`

**Recommendation Logic**:
- Sleep < 420 min OR HR > 85 BPM → URGENT → Decaf/Herbal Tea
- Sleep ≥ 420 min AND HR ≤ 85 BPM → OPTIMISTIC → Espresso/Americano
- Temp > 25°C → Add "Iced" modifier

---

Good luck with your demo! 🚀☕
