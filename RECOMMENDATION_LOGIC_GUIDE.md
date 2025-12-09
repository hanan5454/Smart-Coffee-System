# ☕ Recommendation Logic Guide

## 🎯 How the Recommendation System Works

The dashboard now **dynamically calculates** the coffee recommendation based on your health and weather data!

---

## 📊 The Logic

### Step 1: Check for Urgent Conditions

```javascript
const isUrgent = sleepDuration < 420 || heartRate > 85;
```

**URGENT** if:
- Sleep < 420 minutes (7 hours) **OR**
- Heart Rate > 85 BPM

### Step 2: Determine Beverage Type

**If URGENT**:
- Randomly choose: Decaf **or** Herbal Tea
- (Protects user from caffeine)

**If OPTIMISTIC**:
- Randomly choose: Espresso **or** Americano
- (User is well-rested, can handle caffeine)

### Step 3: Add Temperature Modifier

```javascript
const modifier = temperature > 25 ? 'Iced' : '';
```

**If temperature > 25°C**:
- Add "Iced" prefix
- Example: "Iced Espresso", "Iced Herbal Tea"

---

## 🔄 Why It Changes

The recommendation uses `Math.random()` to vary between options:

```javascript
// For URGENT conditions
beverageType = Math.random() > 0.5 ? 'Decaf' : 'Herbal Tea';

// For OPTIMISTIC conditions
beverageType = Math.random() > 0.5 ? 'Espresso' : 'Americano';
```

**This means**:
- Each time you refresh the page, you might get a different beverage
- But it will always follow the rules (URGENT → Decaf/Herbal Tea, OPTIMISTIC → Espresso/Americano)

---

## 🧪 Testing Different Scenarios

### Scenario 1: Good Sleep, Normal Heart Rate (OPTIMISTIC)

**Current Default**:
- Sleep: 450 minutes (7.5 hours)
- Heart Rate: 72 BPM
- Temperature: 22°C

**Expected**: Espresso **or** Americano (randomly chosen)

**To test**: Refresh the page multiple times - you'll see it alternate between Espresso and Americano

---

### Scenario 2: Poor Sleep (URGENT)

Open browser console (F12) and run:

```javascript
updateMockData({
  health: {
    sleepDuration: 360,  // 6 hours - below 7 hour threshold
    restingHeartRate: 72
  }
});
```

**Expected**: Decaf **or** Herbal Tea (randomly chosen)

---

### Scenario 3: High Heart Rate (URGENT)

```javascript
updateMockData({
  health: {
    sleepDuration: 450,
    restingHeartRate: 92  // Above 85 BPM threshold
  }
});
```

**Expected**: Decaf **or** Herbal Tea (randomly chosen)

---

### Scenario 4: Hot Weather (ICED)

```javascript
updateMockData({
  weather: {
    temperature: 32,  // Above 25°C threshold
    condition: "Sunny"
  }
});
```

**Expected**: **Iced** Espresso **or** **Iced** Americano

---

### Scenario 5: Poor Sleep + Hot Weather

```javascript
updateMockData({
  health: {
    sleepDuration: 360,
    restingHeartRate: 72
  },
  weather: {
    temperature: 32,
    condition: "Sunny"
  }
});
```

**Expected**: **Iced** Decaf **or** **Iced** Herbal Tea

---

## 🎬 For Your Demo

### Show the Randomness

1. **Open the dashboard** (http://localhost:8080)
2. **Note the current recommendation** (e.g., "Espresso")
3. **Refresh the page** (F5 or Ctrl+R)
4. **Show that it might change** to "Americano"
5. **Explain**: "The system randomly varies between appropriate options to provide variety while following the health rules"

### Show Different Scenarios

1. **Open browser console** (F12)
2. **Run the test scenarios** above
3. **Show how the recommendation changes** based on health data
4. **Explain the logic** at each step

---

## 💡 Why Randomness?

**Good Question!** Here's why:

1. **Variety**: Users don't want the same coffee every day
2. **Personalization**: Within safe boundaries, give options
3. **Realistic**: Mimics how a real AI would provide varied suggestions
4. **Demonstration**: Shows the system is dynamic, not hardcoded

**In Production**: You could:
- Use user preferences to weight the random choice
- Track history to avoid repetition
- Let users "favorite" certain beverages
- Use more sophisticated AI to learn preferences

---

## 🔧 How to Make It Always Show the Same

If you want consistent results for your demo, you can remove the randomness:

### For URGENT (always Decaf):
```javascript
beverageType = 'Decaf';
```

### For OPTIMISTIC (always Espresso):
```javascript
beverageType = 'Espresso';
```

**Location**: `frontend/app.js`, in the `calculateRecommendation()` function

---

## 📊 Complete Logic Flow

```
START
  ↓
Check: Sleep < 420 OR HR > 85?
  ↓
YES → URGENT
  ↓
  Random: Decaf or Herbal Tea
  ↓
NO → OPTIMISTIC
  ↓
  Random: Espresso or Americano
  ↓
Check: Temperature > 25°C?
  ↓
YES → Add "Iced" prefix
  ↓
NO → Keep as is
  ↓
Generate personalized message
  ↓
Display recommendation
  ↓
END
```

---

## 🎯 Key Points for Demo

1. **"The system follows strict health rules"**
   - Sleep < 7 hours → No caffeine
   - Heart rate > 85 BPM → No caffeine
   - Otherwise → Caffeinated options

2. **"It provides variety within safe boundaries"**
   - Randomly chooses between appropriate options
   - Keeps recommendations interesting

3. **"It adapts to weather"**
   - Hot days → Iced versions
   - Cool days → Hot beverages

4. **"It's fully dynamic"**
   - Recalculates on every page load
   - Can be updated in real-time via console
   - Not hardcoded

---

## ✅ Testing Checklist

- [ ] Default scenario shows Espresso or Americano
- [ ] Refreshing page shows variation
- [ ] Poor sleep (360 min) shows Decaf or Herbal Tea
- [ ] High heart rate (92 BPM) shows Decaf or Herbal Tea
- [ ] Hot weather (32°C) adds "Iced" prefix
- [ ] Combined scenarios work correctly
- [ ] Email body matches the recommendation
- [ ] Brew button sends correct recommendation to API

---

## 🚀 Quick Test Commands

Copy these into your browser console (F12):

```javascript
// Test 1: Good sleep (should show Espresso/Americano)
updateMockData({ health: { sleepDuration: 480, restingHeartRate: 70 } });

// Test 2: Poor sleep (should show Decaf/Herbal Tea)
updateMockData({ health: { sleepDuration: 360, restingHeartRate: 70 } });

// Test 3: High HR (should show Decaf/Herbal Tea)
updateMockData({ health: { sleepDuration: 480, restingHeartRate: 95 } });

// Test 4: Hot weather (should add "Iced")
updateMockData({ weather: { temperature: 35, condition: "Sunny" } });

// Test 5: Reset to default
updateMockData({ 
  health: { sleepDuration: 450, restingHeartRate: 72 },
  weather: { temperature: 22, condition: "Clear" }
});
```

---

**Your dashboard now has dynamic, intelligent recommendations!** 🚀☕
