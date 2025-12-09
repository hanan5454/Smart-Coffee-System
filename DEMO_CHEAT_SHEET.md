# 🎯 Demo Cheat Sheet - Quick Reference

## 🌐 URLs
- **Dashboard**: http://localhost:8080
- **API**: http://localhost:3001
- **Health Check**: http://localhost:3001/health

---

## ☕ Recommendation Logic (MEMORIZE THIS!)

| Condition | Tone | Beverage | Modifier |
|-----------|------|----------|----------|
| Sleep < 420 min OR HR > 85 BPM | URGENT | Decaf/Herbal Tea | - |
| Sleep ≥ 420 min AND HR ≤ 85 BPM | OPTIMISTIC | Espresso/Americano | - |
| Temp > 25°C | (same as above) | (same as above) | **Iced** |

**Examples**:
- 360 min sleep, 92 BPM, 20°C → URGENT → Herbal Tea
- 480 min sleep, 68 BPM, 18°C → OPTIMISTIC → Espresso
- 450 min sleep, 72 BPM, 32°C → OPTIMISTIC → **Iced** Americano

---

## 📊 Current Mock Data

```javascript
Sleep: 450 minutes (7.5 hours)
Heart Rate: 72 BPM
Temperature: 22°C
Condition: Clear

Expected: OPTIMISTIC tone, Espresso/Americano
```

---

## 🎬 Demo Flow (10 minutes)

1. **Show Dashboard** (2 min)
   - Open http://localhost:8080
   - Walk through metrics
   - Click "Brew Now"
   - Show API log

2. **Test API** (1 min)
   ```powershell
   Invoke-WebRequest -Uri http://localhost:3001/v1/prepare -Method POST -Headers @{"Content-Type"="application/json"} -Body '{"command":"START_PREP","recipe_name":"Americano"}'
   ```

3. **Explain Workflow** (3 min)
   - Open `n8n-workflow-enhanced.json`
   - Show mock data nodes
   - Show validation logic
   - Show recommendation logic
   - Show test scenarios

4. **Show Documentation** (2 min)
   - README.md
   - Requirements (6 requirements, 25+ criteria)
   - Design (11 correctness properties)
   - Tasks (completed implementation)

5. **Explain Scenarios** (2 min)
   - Poor sleep → URGENT → Decaf
   - Hot weather → ICED modifier
   - Boundary cases

---

## 💬 Key Talking Points

### Opening
"This is a smart coffee brewing system that provides personalized, health-aware recommendations. It analyzes sleep, heart rate, and weather to make intelligent suggestions."

### Requirements
"I used EARS format for formal requirements - 6 main requirements with 25+ acceptance criteria, all traceable through design to implementation."

### Design
"I defined 11 correctness properties that the system must satisfy. The architecture is modular with comprehensive error handling."

### Implementation
"The workflow is fully functional with mock APIs. In production, you'd swap mock nodes for real API integrations. Built-in test scenarios validate the logic."

### Testing
"Property-based testing approach with each property mapped to specific requirements. In-workflow tests prove the logic works correctly."

### Closing
"The system is production-ready. You'd just need to add real API credentials and set up scheduled execution."

---

## 🎯 If Asked...

**"Why mock APIs?"**
→ "This is a demonstration/assignment. The workflow is designed to work with real APIs - you'd just configure credentials and swap the mock nodes."

**"How does it handle errors?"**
→ "Every data point is validated. If any API fails, the error handler logs the issue with helpful messages and the workflow continues gracefully."

**"What about testing?"**
→ "Three built-in test scenarios validate the recommendation logic. The design includes 11 correctness properties for property-based testing."

**"Can you show it working?"**
→ "Yes! The dashboard is running at localhost:8080. Click 'Brew Now' and watch the API receive the command."

**"What about real deployment?"**
→ "Import the workflow into n8n, configure real API credentials, set up scheduled execution, and monitor via n8n's dashboard."

---

## 📁 Key Files to Reference

1. **n8n-workflow-enhanced.json** - Complete workflow
2. **.kiro/specs/smart-coffee-workflow/requirements.md** - Formal requirements
3. **.kiro/specs/smart-coffee-workflow/design.md** - Architecture & properties
4. **.kiro/specs/smart-coffee-workflow/tasks.md** - Implementation plan
5. **README.md** - Project overview

---

## 🔢 Numbers to Remember

- **6** main requirements
- **25+** acceptance criteria
- **11** correctness properties
- **20+** workflow nodes
- **3** built-in test scenarios
- **420** minutes = 7 hours (sleep threshold)
- **85** BPM (heart rate threshold)
- **25**°C (temperature threshold)

---

## 🚨 Emergency Troubleshooting

**Dashboard won't load**:
- Refresh: Ctrl+Shift+R
- Check: http://localhost:8080
- Check browser console (F12)

**Brew button doesn't work**:
- Check API is running on port 3001
- Check browser console
- Verify API status indicator is green

**API not responding**:
- Check terminal for errors
- Restart: Stop and run `npm start` in mock-coffee-api folder

---

## ✅ Pre-Demo Checklist

- [ ] Coffee Machine API running (port 3001)
- [ ] Dashboard running (port 8080)
- [ ] Browser open to http://localhost:8080
- [ ] Editor open with workflow JSON
- [ ] Documentation files ready
- [ ] This cheat sheet handy
- [ ] Confident and ready!

---

## 🎉 You Got This!

Remember:
- Speak clearly and confidently
- Explain as you go
- Show, don't just tell
- Be ready for questions
- Have fun!

**Good luck! 🚀☕**
