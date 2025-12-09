# Production Schedule Configuration

## Overview

This document provides instructions for configuring the Smart Coffee Brewing System for scheduled production execution.

## Schedule Trigger Configuration

### Recommended Schedule

**Daily Execution:** 7:00 AM local time  
**Rationale:** Provides coffee recommendation at the start of the day when users need it most

### n8n Schedule Trigger Setup

#### Option 1: Using n8n UI

1. Open your workflow in n8n
2. Replace the "Manual Trigger" node with a "Schedule Trigger" node
3. Configure the Schedule Trigger:
   - **Mode:** Interval
   - **Interval:** Custom
   - **Cron Expression:** `0 7 * * *`
   - **Timezone:** Your local timezone (e.g., `America/New_York`, `Europe/London`)

#### Option 2: Using Workflow JSON

Replace the Manual Trigger node in your workflow JSON with:

```json
{
  "parameters": {
    "rule": {
      "interval": [
        {
          "field": "cronExpression",
          "expression": "0 7 * * *"
        }
      ]
    },
    "timezone": "America/New_York"
  },
  "id": "schedule-trigger",
  "name": "Daily 7 AM Trigger",
  "type": "n8n-nodes-base.scheduleTrigger",
  "typeVersion": 1.1,
  "position": [250, 300]
}
```

### Cron Expression Reference

| Schedule | Cron Expression | Description |
|----------|----------------|-------------|
| Daily at 7 AM | `0 7 * * *` | Every day at 7:00 AM |
| Daily at 6:30 AM | `30 6 * * *` | Every day at 6:30 AM |
| Weekdays at 7 AM | `0 7 * * 1-5` | Monday-Friday at 7:00 AM |
| Twice daily | `0 7,15 * * *` | 7:00 AM and 3:00 PM |
| Every 2 hours | `0 */2 * * *` | Every 2 hours |

### Timezone Configuration

Common timezone values:
- **US Eastern:** `America/New_York`
- **US Pacific:** `America/Los_Angeles`
- **UK:** `Europe/London`
- **Central Europe:** `Europe/Paris`
- **India:** `Asia/Kolkata`
- **Australia:** `Australia/Sydney`
- **Japan:** `Asia/Tokyo`

**Important:** Always set the timezone to match your location for accurate scheduling.

## Production Workflow Configuration

### Step 1: Update Trigger Node

```bash
# In n8n UI:
1. Open workflow: "Smart Coffee Brewing System - Enhanced"
2. Click on "Manual Trigger" node
3. Delete the node
4. Add new node: "Schedule Trigger"
5. Configure as shown above
6. Connect to "Mock Sleep Data" node
7. Save workflow
```

### Step 2: Verify Schedule

```bash
# In n8n UI:
1. Click on "Schedule Trigger" node
2. Check "Next Execution" time
3. Verify timezone is correct
4. Verify cron expression is correct
```

### Step 3: Test Schedule (Optional)

```bash
# Temporarily set to run every minute for testing:
Cron Expression: * * * * *

# Wait 1 minute and verify execution
# Then change back to production schedule: 0 7 * * *
```

## Alternative Scheduling Options

### Option A: Multiple Daily Executions

For users who want recommendations throughout the day:

```json
{
  "parameters": {
    "rule": {
      "interval": [
        {
          "field": "cronExpression",
          "expression": "0 7,12,18 * * *"
        }
      ]
    },
    "timezone": "America/New_York"
  },
  "name": "Three Times Daily Trigger"
}
```

**Schedule:** 7:00 AM, 12:00 PM, 6:00 PM

### Option B: Weekday Only

For users who only want recommendations on work days:

```json
{
  "parameters": {
    "rule": {
      "interval": [
        {
          "field": "cronExpression",
          "expression": "0 7 * * 1-5"
        }
      ]
    },
    "timezone": "America/New_York"
  },
  "name": "Weekday Morning Trigger"
}
```

**Schedule:** Monday-Friday at 7:00 AM

### Option C: Custom Interval

For users who want more frequent updates:

```json
{
  "parameters": {
    "rule": {
      "interval": [
        {
          "field": "hours",
          "hoursInterval": 4
        }
      ]
    },
    "timezone": "America/New_York"
  },
  "name": "Every 4 Hours Trigger"
}
```

**Schedule:** Every 4 hours, starting from midnight

## Monitoring and Maintenance

### Enable Workflow Execution History

1. In n8n, go to Settings → Workflow Settings
2. Enable "Save Execution Progress"
3. Set "Save Data on Error" to "All"
4. Set "Save Data on Success" to "All"

### Set Up Execution Alerts

Configure n8n to send alerts on workflow failures:

1. Add an "Error Trigger" workflow
2. Configure to send email/Slack notification on errors
3. Include workflow name, error message, and timestamp

### Monitor Execution Logs

```bash
# View n8n logs
docker logs n8n  # If using Docker
# or
pm2 logs n8n     # If using PM2
# or
journalctl -u n8n  # If using systemd
```

## Production Checklist

Before enabling scheduled execution:

- [ ] Schedule Trigger configured with correct cron expression
- [ ] Timezone set to local timezone
- [ ] Next execution time verified
- [ ] All API credentials configured (if using real APIs)
- [ ] Email SMTP settings configured (if using real email)
- [ ] Coffee machine API endpoint verified
- [ ] Workflow execution history enabled
- [ ] Error alerting configured
- [ ] Test execution completed successfully
- [ ] Workflow saved and activated

## Activation

### Enable Scheduled Workflow

1. In n8n UI, open the workflow
2. Click the toggle switch in the top-right corner to "Active"
3. Verify the status shows "Active" with a green indicator
4. Check "Next Execution" time in the Schedule Trigger node

### Deactivate Workflow

To temporarily stop scheduled executions:

1. Click the toggle switch to "Inactive"
2. Workflow will not execute until reactivated

## Troubleshooting

### Schedule Not Triggering

**Issue:** Workflow doesn't execute at scheduled time

**Solutions:**
1. Verify workflow is "Active" (toggle switch is on)
2. Check cron expression is correct
3. Verify timezone matches your location
4. Check n8n service is running
5. Review n8n logs for errors

### Wrong Execution Time

**Issue:** Workflow executes at wrong time

**Solutions:**
1. Verify timezone setting in Schedule Trigger
2. Check server timezone: `date` (Linux) or `Get-Date` (Windows)
3. Update timezone in Schedule Trigger node
4. Save and reactivate workflow

### Multiple Executions

**Issue:** Workflow executes multiple times

**Solutions:**
1. Check for duplicate Schedule Trigger nodes
2. Verify only one workflow is active
3. Check cron expression doesn't have wildcards unintentionally

## Cost Considerations

### API Usage Estimates (Daily Execution)

**With Real APIs:**
- Google Fit API: Free (within quota)
- OpenWeatherMap API: Free tier (60 calls/min)
- OpenAI API: ~$0.002 per execution (GPT-3.5-turbo)
- Email (SMTP): Free (Gmail, etc.)

**Monthly Cost Estimate:** ~$0.06 (30 days × $0.002)

**With Mock APIs:**
- All components: $0 (completely free)

## Backup and Recovery

### Export Scheduled Workflow

```bash
# Regular backups recommended
1. Export workflow weekly
2. Store in version control (Git)
3. Include credentials documentation (not actual keys)
4. Test import periodically
```

### Disaster Recovery

```bash
# If workflow fails:
1. Check execution history for errors
2. Review error logs
3. Verify API endpoints are accessible
4. Test with manual trigger first
5. Reactivate schedule once fixed
```

## Next Steps

After configuring the schedule:

1. ✅ Monitor first few executions
2. ✅ Verify emails are received
3. ✅ Check coffee machine API logs
4. ✅ Review execution history
5. ✅ Adjust schedule if needed
6. ✅ Set up long-term monitoring

## Support

For issues with scheduling:
- Check n8n documentation: https://docs.n8n.io/
- Review cron expression: https://crontab.guru/
- n8n community forum: https://community.n8n.io/

---

**Configuration Status:** Ready for Production  
**Recommended Schedule:** Daily at 7:00 AM  
**Estimated Setup Time:** 5-10 minutes
