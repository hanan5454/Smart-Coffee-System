# 📋 API Logs Access Guide

## 🎯 Where to Find API Logs

The API logs appear in the **terminal/command prompt** where you started the Coffee Machine API server.

---

## 🖥️ Accessing the Logs

### Step 1: Find the API Terminal

Look for the terminal window that shows:

```
═══════════════════════════════════════════
☕  Mock Coffee Machine API
═══════════════════════════════════════════
🚀 Server running on http://localhost:3001
📡 Endpoint: POST /v1/prepare
💚 Health check: GET /health
═══════════════════════════════════════════
```

**This is your API log terminal!**

---

## 📊 What You'll See in the Logs

### 1. **Coffee Brewing Commands**

When someone clicks "Brew Now":

```
[2025-12-07T23:31:24.229Z] POST /v1/prepare
☕ Coffee Machine Command Received:
   Command: START_PREP
   Recipe: Espresso
   Status: Brewing started...

📧 ═══════════════════════════════════════════
   EMAIL NOTIFICATION SENT
   ═══════════════════════════════════════════
   To: hanan2personal@gmail.com
   Subject: Your Espresso is Ready! ☕
   Body:
   ───────────────────────────────────────────
   Good news! Your personalized Espresso has
   finished brewing and is ready to enjoy.
   
   Your coffee was prepared based on your
   health metrics and current weather conditions.
   
   Enjoy your perfectly crafted beverage!
   ───────────────────────────────────────────
   Status: ✅ Email delivered successfully
   ═══════════════════════════════════════════
```

### 2. **User Feedback Submissions**

When someone submits feedback:

```
📊 ═══════════════════════════════════════════
   USER FEEDBACK RECEIVED
   ═══════════════════════════════════════════
   ID: #1
   Rating: ⭐⭐⭐⭐⭐ (5/5)
   Timestamp: 2025-12-07T23:45:00.000Z
   ═══════════════════════════════════════════
```

Or for low ratings:

```
📊 ═══════════════════════════════════════════
   USER FEEDBACK RECEIVED
   ═══════════════════════════════════════════
   ID: #2
   Rating: ⭐⭐ (2/5)
   Issue: NOT ACCURATE ENOUGH
   Comments: "Coffee was too weak"
   Timestamp: 2025-12-07T23:46:00.000Z
   ═══════════════════════════════════════════
```

### 3. **Health Checks**

Periodic health checks from the dashboard:

```
[2025-12-07T23:30:41.733Z] GET /health
```

### 4. **Feedback Retrieval**

When developers access feedback data:

```
[2025-12-07T23:50:00.000Z] GET /feedback
📊 Returning 5 feedback entries
```

---

## 🎬 For Your Demo

### Show the Logs Live:

1. **Position the terminal** so it's visible during your demo
2. **Click "Brew Now"** on the dashboard
3. **Point to the terminal** - show the brewing command and email notification
4. **Submit feedback** with a low rating
5. **Point to the terminal** - show the detailed feedback log
6. **Explain**: "All activity is logged in real-time for monitoring and debugging"

---

## 💡 Tips for Demo

### Make the Terminal Visible:

1. **Windows**: 
   - Arrange windows side-by-side
   - Browser on left, terminal on right
   - Or use Windows + Arrow keys to snap windows

2. **Increase Font Size**:
   - Right-click terminal title bar → Properties → Font
   - Choose larger font for better visibility

3. **Use Full Screen**:
   - If presenting, make terminal full screen when showing logs
   - Then switch back to browser

### What to Highlight:

✅ **Real-time logging** - Everything happens instantly
✅ **Detailed information** - All relevant data captured
✅ **Visual formatting** - Easy to read with emojis and boxes
✅ **Timestamps** - Track when events occur
✅ **Structured data** - Organized and professional

---

## 🔍 If You Can't Find the Terminal

### Option 1: Check Running Processes

The API should be running on **Process ID 10** (or similar).

To check:
```powershell
netstat -ano | findstr :3001
```

This shows what's using port 3001.

### Option 2: Restart the API

If you closed the terminal:

1. Open a new terminal
2. Navigate to project directory:
   ```bash
   cd mock-coffee-api
   ```
3. Start the API:
   ```bash
   npm start
   ```
4. **Keep this terminal open!**

---

## 📸 Screenshot for Demo

If you're recording or presenting:

1. **Before demo**: Take a screenshot of the terminal
2. **During demo**: Show the live terminal
3. **After demo**: Show accumulated logs

---

## 🎯 Key Talking Points

### "Real-time Monitoring"
- "All API activity is logged in real-time"
- "Developers can monitor system health and user activity"

### "Detailed Logging"
- "Every brewing command is logged with full details"
- "Email notifications are tracked"
- "User feedback is captured with timestamps"

### "Production Ready"
- "In production, these logs would go to a logging service"
- "Examples: CloudWatch, Datadog, Splunk"
- "Enables monitoring, alerting, and debugging"

---

## 🚀 Production Logging

In a real deployment, you'd use:

### Logging Services:
- **AWS CloudWatch** - For AWS deployments
- **Google Cloud Logging** - For GCP deployments
- **Datadog** - Cross-platform monitoring
- **Splunk** - Enterprise logging
- **ELK Stack** - Elasticsearch, Logstash, Kibana

### Log Levels:
```javascript
console.log()   // INFO - General information
console.warn()  // WARN - Warnings
console.error() // ERROR - Errors
console.debug() // DEBUG - Debugging info
```

### Structured Logging:
```javascript
logger.info('Coffee brewed', {
  recipe: 'Espresso',
  userId: 'user123',
  timestamp: new Date().toISOString()
});
```

---

## ✅ Quick Reference

**Where**: Terminal running `npm start` in `mock-coffee-api` folder

**What to look for**:
- ☕ Coffee brewing commands
- 📧 Email notifications
- 📊 User feedback
- 🔍 Health checks

**For demo**:
- Keep terminal visible
- Point to logs as actions happen
- Explain real-time monitoring

---

**Your API logs are ready to showcase!** 📋✨

Just keep that terminal window visible during your demo!
