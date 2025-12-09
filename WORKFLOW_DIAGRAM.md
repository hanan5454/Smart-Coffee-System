# Workflow Architecture Diagram

## Complete Enhanced Workflow

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ⚙️ CONFIGURATION NODE                         │
│  (Stores all thresholds: sleep, HR, temp, recommendations)          │
└─────────────────────────────────────────────────────────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
        ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
        │  Sleep Data   │ │   HR Data     │ │ Weather Data  │
        │  {duration}   │ │{restingAvg}   │ │{temp,condition│
        └───────┬───────┘ └───────┬───────┘ └───────┬───────┘
                │                 │                 │
                ▼                 ▼                 ▼
        ┌───────────────┐ ┌───────────────┐ ┌───────────────┐
        │✅ Validate    │ │✅ Validate    │ │✅ Validate    │
        │  Sleep Data   │ │  Heart Rate   │ │ Weather Data  │
        │ (0-1000 min)  │ │ (40-200 BPM)  │ │(-50 to 60°C)  │
        └───────┬───────┘ └───────┬───────┘ └───────┬───────┘
                │                 │                 │
                │ [On Error]      │ [On Error]      │ [On Error]
                ├─────────────────┼─────────────────┤
                │                 │                 │
                │                 ▼                 │
                │         ┌───────────────┐         │
                │         │🚨 Error       │         │
                │         │   Handler     │         │
                │         └───────┬───────┘         │
                │                 │                 │
                │                 ▼                 │
                │         ┌───────────────┐         │
                │         │🔄 Fallback    │         │
                │         │Recommendation │         │
                │         └───────┬───────┘         │
                │                 │                 │
                └─────────────────┼─────────────────┘
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
            ┌───────────────────────────────────────┐
            │    🔀 Merge Validated Data            │
            │  (Combines sleep, HR, weather)        │
            └───────────────┬───────────────────────┘
                            │
                            ▼
            ┌───────────────────────────────────────┐
            │      YOUR CHATGPT NODE                │
            │  (Original prompt - UNCHANGED)        │
            │  Returns: {email_body, coffee_rec}    │
            └───────────────┬───────────────────────┘
                            │
                            ▼
            ┌───────────────────────────────────────┐
            │  ✅ Validate ChatGPT Response         │
            │  (Checks JSON format & required fields│
            └───────────────┬───────────────────────┘
                            │
                            ▼
            ┌───────────────────────────────────────┐
            │      📝 Console Logger                │
            │  (Detailed execution logs)            │
            └───────────────┬───────────────────────┘
                            │
                            ▼
            ┌───────────────────────────────────────┐
            │    📊 Log to Google Sheets            │
            │  (Historical tracking)                │
            └───────────────┬───────────────────────┘
                            │
                ┌───────────┴───────────┐
                │                       │
                ▼                       ▼
    ┌───────────────────┐   ┌───────────────────┐
    │  YOUR EMAIL NODE  │   │ YOUR COFFEE API   │
    │  (UNCHANGED)      │   │ NODE (UNCHANGED)  │
    │ damla_simsek@...  │   │ ex.coffee.machine │
    └───────────────────┘   └───────────────────┘
```

## Testing Branch (Parallel Flow)

```
┌───────────────────────────────────────────────────────────────┐
│                    🧪 Test Trigger                            │
│                  (Manual execution)                           │
└───────────────────┬───────────────────────────────────────────┘
                    │
        ┌───────────┼───────────┐
        │           │           │
        ▼           ▼           ▼
┌──────────┐ ┌──────────┐ ┌──────────┐
│🧪 Test 1 │ │🧪 Test 2 │ │🧪 Test 3 │
│  URGENT  │ │OPTIMISTIC│ │OPTIMISTIC│
│          │ │  + ICED  │ │          │
│Sleep:300 │ │Sleep:480 │ │Sleep:420 │
│HR: 90    │ │HR: 70    │ │HR: 80    │
│Temp: 10  │ │Temp: 30  │ │Temp: 22  │
└────┬─────┘ └────┬─────┘ └────┬─────┘
     │            │            │
     └────────────┼────────────┘
                  │
                  ▼
        ┌─────────────────┐
        │  🔀 Merge Tests │
        └────────┬─────────┘
                 │
                 │ [Joins Main Flow at Validation]
                 │
                 ▼
        ┌─────────────────┐
        │ [Main Flow...]  │
        └────────┬─────────┘
                 │
                 ▼
        ┌─────────────────┐
        │🧪 Test Validator│
        │ (Pass/Fail)     │
        └─────────────────┘
```

## Dashboard Webhook Branch

```
┌───────────────────────────────────────────────────────────────┐
│              🌐 Dashboard Webhook                             │
│         POST /webhook/coffee-dashboard                        │
│  Accepts: {override_sleep, override_hr, override_temp}       │
└───────────────────┬───────────────────────────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │🔧 Process Dashboard   │
        │      Input            │
        │ (Handle overrides)    │
        └───────────┬───────────┘
                    │
                    │ [Joins Main Flow at Validation]
                    │
                    ▼
        ┌───────────────────────┐
        │   [Main Flow...]      │
        └───────────┬───────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │📤 Dashboard Response  │
        │ Returns: {status,     │
        │  recommendation, data}│
        └───────────────────────┘
```

## Error Flow (All Nodes)

```
┌─────────────────────────────────────────────────────────────┐
│              ANY NODE FAILURE                               │
│  (Validation, ChatGPT, Email, API, Sheets)                  │
└───────────────────┬─────────────────────────────────────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  🚨 Error Handler     │
        │  - Categorizes error  │
        │  - Logs details       │
        │  - Provides suggestion│
        └───────────┬───────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │🔄 Fallback            │
        │   Recommendation      │
        │ (Safe default: Decaf) │
        └───────────┬───────────┘
                    │
                    ▼
        ┌───────────────────────┐
        │  Email + Coffee API   │
        │  (Continues workflow) │
        └───────────────────────┘
```

## Data Flow

### Input Data Structure:
```json
{
  "sleep_data": {"duration": 450},
  "hr_data": {"restingAverage": 72},
  "weather_data": {"condition": "Clear", "temperature": 22}
}
```

### After Validation:
```json
{
  "sleep_data": {"duration": 450},
  "hr_data": {"restingAverage": 72},
  "weather_data": {"condition": "Clear", "temperature": 22},
  "validation": {
    "status": "passed",
    "warnings": []
  }
}
```

### After ChatGPT:
```json
{
  "email_body": "Good morning! You had a great night's sleep...",
  "coffee_recommendation": "Espresso",
  "validation": {
    "status": "passed",
    "timestamp": "2025-12-07T10:30:00Z"
  }
}
```

### Google Sheets Log:
```
| timestamp | sleep | hr | temp | condition | recommendation | tone | status |
|-----------|-------|----|----- |-----------|----------------|------|--------|
| 2025-12-07T10:30:00Z | 450 | 72 | 22 | Clear | Espresso | OPTIMISTIC | success |
```

## Node Count Summary

### Original Workflow: 6 nodes
- Sleep Data
- HR Data
- Weather Data
- ChatGPT
- Email
- Coffee Machine API

### Enhanced Workflow: 25 nodes (+19)
- **Configuration**: 1 node
- **Validation**: 3 nodes
- **Merging**: 1 node
- **Response Validation**: 1 node
- **Logging**: 2 nodes
- **Error Handling**: 2 nodes
- **Testing**: 6 nodes
- **Dashboard**: 3 nodes
- **Original**: 6 nodes (unchanged)

## Execution Paths

### Path 1: Normal Execution
```
Config → Data → Validate → Merge → ChatGPT → Validate → Log → Email + API
```

### Path 2: Validation Error
```
Config → Data → Validate → [ERROR] → Error Handler → Fallback → Email + API
```

### Path 3: Test Execution
```
Test Trigger → Test Scenarios → Merge → [Main Flow] → Test Validator
```

### Path 4: Dashboard Request
```
Webhook → Process Input → [Main Flow] → Dashboard Response
```

## Key Features Visualization

```
┌─────────────────────────────────────────────────────────────┐
│                    ENHANCEMENTS                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ✅ VALIDATION                                              │
│     ├─ Sleep: 0-1000 min                                   │
│     ├─ HR: 40-200 BPM                                      │
│     └─ Temp: -50 to 60°C                                   │
│                                                             │
│  🧪 TESTING                                                 │
│     ├─ Test 1: URGENT (Sleep 300, HR 90)                   │
│     ├─ Test 2: OPTIMISTIC + ICED (Sleep 480, Temp 30)      │
│     └─ Test 3: OPTIMISTIC (Sleep 420, HR 80)               │
│                                                             │
│  📊 LOGGING                                                 │
│     ├─ Console: Detailed execution logs                    │
│     └─ Google Sheets: Historical tracking                  │
│                                                             │
│  🚨 ERROR HANDLING                                          │
│     ├─ Categorized error messages                          │
│     ├─ Actionable suggestions                              │
│     └─ Fallback recommendations                            │
│                                                             │
│  🌐 DASHBOARD                                               │
│     ├─ Webhook endpoint                                    │
│     ├─ Manual overrides                                    │
│     └─ JSON response                                       │
│                                                             │
│  ⚙️ CONFIGURATION                                           │
│     └─ Adjustable thresholds (no prompt editing)           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

## Implementation Complexity

```
Simple ████████░░ 80%
- Most nodes are straightforward Code nodes
- Clear connection patterns
- Well-documented code

Time to Implement: 2-3 hours
- 30 min: Configuration & Validation
- 30 min: Logging & Error Handling
- 30 min: Testing Suite
- 30 min: Dashboard Webhook
- 30 min: Testing & Debugging
```

## Benefits

```
┌──────────────────────┬──────────┬──────────┐
│ Feature              │ Before   │ After    │
├──────────────────────┼──────────┼──────────┤
│ Data Validation      │ ❌       │ ✅       │
│ Error Handling       │ Basic    │ Advanced │
│ Testing              │ Manual   │ Automated│
│ Logging              │ None     │ Full     │
│ Dashboard API        │ ❌       │ ✅       │
│ Configurable         │ ❌       │ ✅       │
│ Fallback System      │ ❌       │ ✅       │
│ Historical Data      │ ❌       │ ✅       │
└──────────────────────┴──────────┴──────────┘
```
