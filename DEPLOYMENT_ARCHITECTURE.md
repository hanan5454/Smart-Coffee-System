# Deployment Architecture

**Smart Coffee Brewing System - Production Architecture**

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                         Production Environment                       │
│                                                                       │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                        User Layer                               │ │
│  │                                                                  │ │
│  │  ┌──────────────┐         ┌──────────────┐                    │ │
│  │  │   Browser    │────────▶│  Dashboard   │                    │ │
│  │  │              │         │   (Static)   │                    │ │
│  │  └──────────────┘         └──────────────┘                    │ │
│  │                                  │                              │ │
│  └──────────────────────────────────┼──────────────────────────────┘ │
│                                     │                                │
│  ┌──────────────────────────────────┼──────────────────────────────┐ │
│  │                        Application Layer                        │ │
│  │                                  │                              │ │
│  │  ┌──────────────┐         ┌──────▼──────┐                     │ │
│  │  │     n8n      │────────▶│  Coffee API │                     │ │
│  │  │   Workflow   │         │   Server    │                     │ │
│  │  └──────┬───────┘         └─────────────┘                     │ │
│  │         │                                                       │ │
│  └─────────┼───────────────────────────────────────────────────────┘ │
│            │                                                         │
│  ┌─────────┼───────────────────────────────────────────────────────┐ │
│  │         │              Integration Layer                        │ │
│  │         │                                                        │ │
│  │    ┌────▼────┐  ┌──────────┐  ┌─────────┐  ┌──────────┐      │ │
│  │    │ Google  │  │ OpenAI   │  │ Weather │  │   SMTP   │      │ │
│  │    │   Fit   │  │   API    │  │   API   │  │  Server  │      │ │
│  │    └─────────┘  └──────────┘  └─────────┘  └──────────┘      │ │
│  │                                                                 │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                                                       │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment Option 1: n8n Cloud + Netlify

**Best for:** Quick production deployment, minimal maintenance

```
┌─────────────────────────────────────────────────────────────┐
│                      Internet                                │
└────────────┬────────────────────────────┬───────────────────┘
             │                            │
             │                            │
    ┌────────▼────────┐          ┌───────▼────────┐
    │   Netlify CDN   │          │   n8n Cloud    │
    │   (Dashboard)   │          │   (Workflow)   │
    └────────┬────────┘          └───────┬────────┘
             │                            │
             │                            │
             └────────────┬───────────────┘
                          │
                  ┌───────▼────────┐
                  │  Coffee API    │
                  │  (Serverless)  │
                  └───────┬────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
    ┌────▼────┐     ┌────▼────┐     ┌────▼────┐
    │ Google  │     │ OpenAI  │     │  SMTP   │
    │   Fit   │     │   API   │     │ Service │
    └─────────┘     └─────────┘     └─────────┘
```

**Components:**
- **Dashboard**: Netlify (Free tier)
- **n8n**: n8n Cloud ($20/month)
- **Coffee API**: AWS Lambda or Vercel Functions
- **External APIs**: Google Fit, OpenAI, OpenWeatherMap, SMTP

**Pros:**
- ✅ Fast setup (2-4 hours)
- ✅ Automatic scaling
- ✅ Minimal maintenance
- ✅ Built-in SSL/HTTPS
- ✅ Global CDN

**Cons:**
- ⚠️ Monthly subscription costs
- ⚠️ Less control over infrastructure
- ⚠️ Vendor lock-in

**Cost:** ~$20-30/month

---

## 🖥️ Deployment Option 2: Self-Hosted

**Best for:** Full control, custom requirements

```
┌─────────────────────────────────────────────────────────────┐
│                      Internet                                │
└────────────┬────────────────────────────┬───────────────────┘
             │                            │
             │                            │
    ┌────────▼────────┐          ┌───────▼────────┐
    │  CloudFlare CDN │          │  Your Domain   │
    │   (Dashboard)   │          │   + SSL/TLS    │
    └────────┬────────┘          └───────┬────────┘
             │                            │
             └────────────┬───────────────┘
                          │
                  ┌───────▼────────┐
                  │  Nginx Proxy   │
                  │   (Port 443)   │
                  └───────┬────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
    ┌────▼────┐     ┌────▼────┐     ┌────▼────┐
    │   n8n   │     │ Coffee  │     │  Static │
    │  :5678  │     │   API   │     │  Files  │
    └────┬────┘     │  :3000  │     └─────────┘
         │          └────┬────┘
         │               │
         └───────┬───────┘
                 │
    ┌────────────▼────────────┐
    │   Ubuntu Server         │
    │   (DigitalOcean/AWS)    │
    │                         │
    │   - systemd services    │
    │   - PostgreSQL          │
    │   - Redis (optional)    │
    └────────────┬────────────┘
                 │
    ┌────────────▼────────────┐
    │   External APIs         │
    │   - Google Fit          │
    │   - OpenAI              │
    │   - OpenWeatherMap      │
    │   - SMTP                │
    └─────────────────────────┘
```

**Components:**
- **Server**: DigitalOcean Droplet or AWS EC2 (2GB RAM)
- **n8n**: Self-hosted with systemd
- **Coffee API**: Node.js with systemd
- **Dashboard**: Nginx static files
- **Reverse Proxy**: Nginx with SSL
- **Database**: PostgreSQL (for n8n)

**Pros:**
- ✅ Full control
- ✅ Predictable costs
- ✅ Custom configuration
- ✅ No vendor lock-in
- ✅ Can run everything on one server

**Cons:**
- ⚠️ More setup time (1-2 days)
- ⚠️ Requires server management
- ⚠️ Manual scaling
- ⚠️ Responsible for security updates

**Cost:** ~$30-40/month

---

## ☁️ Deployment Option 3: Fully Serverless

**Best for:** High scalability, enterprise use

```
┌─────────────────────────────────────────────────────────────┐
│                      Internet                                │
└────────────┬────────────────────────────┬───────────────────┘
             │                            │
             │                            │
    ┌────────▼────────┐          ┌───────▼────────┐
    │  Vercel Edge    │          │   n8n Cloud    │
    │   (Dashboard)   │          │   (Workflow)   │
    └────────┬────────┘          └───────┬────────┘
             │                            │
             │                            │
             └────────────┬───────────────┘
                          │
                  ┌───────▼────────┐
                  │  AWS Lambda    │
                  │  (Coffee API)  │
                  └───────┬────────┘
                          │
                  ┌───────▼────────┐
                  │  API Gateway   │
                  │  + CloudWatch  │
                  └───────┬────────┘
                          │
         ┌────────────────┼────────────────┐
         │                │                │
    ┌────▼────┐     ┌────▼────┐     ┌────▼────┐
    │ Google  │     │ OpenAI  │     │   SES   │
    │   Fit   │     │   API   │     │ (Email) │
    └─────────┘     └─────────┘     └─────────┘
```

**Components:**
- **Dashboard**: Vercel Edge Network
- **n8n**: n8n Cloud (Pro plan)
- **Coffee API**: AWS Lambda + API Gateway
- **Email**: AWS SES
- **Monitoring**: CloudWatch
- **Database**: DynamoDB (if needed)

**Pros:**
- ✅ Auto-scaling
- ✅ Pay per use
- ✅ High availability
- ✅ Global distribution
- ✅ Minimal maintenance

**Cons:**
- ⚠️ Higher cost at scale
- ⚠️ Cold start latency
- ⚠️ Complex debugging
- ⚠️ Vendor lock-in

**Cost:** ~$50-100/month (scales with usage)

---

## 🔄 Data Flow

### Morning Workflow Execution

```
1. Schedule Trigger (7:00 AM)
   │
   ├─▶ Google Fit API
   │   ├─▶ Get Sleep Duration
   │   └─▶ Get Resting Heart Rate
   │
   ├─▶ OpenWeatherMap API
   │   ├─▶ Get Temperature
   │   └─▶ Get Weather Condition
   │
   ├─▶ Data Validation
   │   ├─▶ Validate Health Data
   │   └─▶ Validate Weather Data
   │
   ├─▶ OpenAI API
   │   ├─▶ Build Prompt (with logic)
   │   ├─▶ Generate Recommendation
   │   └─▶ Parse JSON Response
   │
   ├─▶ Email Service (SMTP)
   │   └─▶ Send Recommendation Email
   │
   └─▶ Coffee Machine API
       ├─▶ POST /v1/prepare
       └─▶ Send Email Notification
```

### User Dashboard Interaction

```
1. User Opens Dashboard
   │
   ├─▶ Load Static Files (HTML/CSS/JS)
   │
   ├─▶ Check API Health
   │   └─▶ GET /health
   │
   ├─▶ Display Mock Data
   │   ├─▶ Health Metrics
   │   ├─▶ Weather Data
   │   └─▶ Recommendation
   │
   └─▶ User Clicks "Brew Now"
       │
       ├─▶ POST /v1/prepare
       │   └─▶ Coffee Machine API
       │
       └─▶ Send Email Notification
```

---

## 🔒 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Security Layers                         │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Layer 1: Network Security                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Firewall Rules                                       │ │
│  │  • DDoS Protection (CloudFlare)                        │ │
│  │  • Rate Limiting                                        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 2: Transport Security                                 │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • SSL/TLS Certificates (Let's Encrypt)               │ │
│  │  • HTTPS Only                                          │ │
│  │  • HSTS Headers                                        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 3: Application Security                               │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • n8n Basic Auth / OAuth                             │ │
│  │  • API Key Authentication                              │ │
│  │  • Input Validation                                    │ │
│  │  • CORS Configuration                                  │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Layer 4: Data Security                                      │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  • Environment Variables for Secrets                   │ │
│  │  • n8n Credential Encryption                          │ │
│  │  • No Sensitive Data in Logs                          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Monitoring Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Monitoring Stack                          │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Application Monitoring                                      │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  n8n Workflow                                           │ │
│  │  ├─▶ Execution Success/Failure Rate                   │ │
│  │  ├─▶ Execution Duration                                │ │
│  │  └─▶ Error Logs                                        │ │
│  │                                                          │ │
│  │  Coffee Machine API                                     │ │
│  │  ├─▶ Request Rate                                      │ │
│  │  ├─▶ Response Time                                     │ │
│  │  ├─▶ Error Rate                                        │ │
│  │  └─▶ Email Delivery Success                           │ │
│  │                                                          │ │
│  │  Dashboard                                              │ │
│  │  ├─▶ Page Load Time                                    │ │
│  │  ├─▶ API Call Success Rate                            │ │
│  │  └─▶ User Interactions                                 │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Infrastructure Monitoring                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Server Metrics                                         │ │
│  │  ├─▶ CPU Usage                                         │ │
│  │  ├─▶ Memory Usage                                      │ │
│  │  ├─▶ Disk Space                                        │ │
│  │  └─▶ Network Traffic                                   │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Alerting                                                    │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Alert Channels                                         │ │
│  │  ├─▶ Email Notifications                               │ │
│  │  ├─▶ Slack/Discord Webhooks                           │ │
│  │  └─▶ SMS (PagerDuty/Twilio)                          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Logging                                                     │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Log Aggregation                                        │ │
│  │  ├─▶ Application Logs                                  │ │
│  │  ├─▶ Access Logs                                       │ │
│  │  ├─▶ Error Logs                                        │ │
│  │  └─▶ Audit Logs                                        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Backup Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Backup Strategy                           │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Daily Backups (Automated)                                   │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  n8n Workflow                                           │ │
│  │  ├─▶ Export to JSON                                    │ │
│  │  ├─▶ Store in S3/Cloud Storage                        │ │
│  │  └─▶ Keep 30 days                                      │ │
│  │                                                          │ │
│  │  Database (if applicable)                               │ │
│  │  ├─▶ PostgreSQL dump                                   │ │
│  │  ├─▶ Store in S3/Cloud Storage                        │ │
│  │  └─▶ Keep 30 days                                      │ │
│  │                                                          │ │
│  │  Configuration Files                                    │ │
│  │  ├─▶ Environment files                                 │ │
│  │  ├─▶ Nginx configs                                     │ │
│  │  ├─▶ systemd services                                  │ │
│  │  └─▶ SSL certificates                                  │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Weekly Backups                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Full System Snapshot                                   │ │
│  │  ├─▶ Server image/snapshot                            │ │
│  │  └─▶ Keep 4 weeks                                      │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  Monthly Backups                                             │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Long-term Archive                                      │ │
│  │  ├─▶ Compressed backups                                │ │
│  │  └─▶ Keep 12 months                                    │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📈 Scaling Architecture

### Horizontal Scaling

```
┌─────────────────────────────────────────────────────────────┐
│                    Load Balancer                             │
│                    (Nginx/HAProxy)                           │
└────────────┬────────────────────────────┬───────────────────┘
             │                            │
    ┌────────▼────────┐          ┌───────▼────────┐
    │   n8n Instance  │          │  n8n Instance  │
    │   (Primary)     │          │  (Secondary)   │
    └────────┬────────┘          └───────┬────────┘
             │                            │
             └────────────┬───────────────┘
                          │
                  ┌───────▼────────┐
                  │   PostgreSQL   │
                  │   (Primary)    │
                  └───────┬────────┘
                          │
                  ┌───────▼────────┐
                  │   PostgreSQL   │
                  │   (Replica)    │
                  └────────────────┘
```

### Vertical Scaling

```
Small (Development)
├─▶ 1 vCPU
├─▶ 2GB RAM
└─▶ 20GB Storage
    Cost: ~$12/month

Medium (Production)
├─▶ 2 vCPU
├─▶ 4GB RAM
└─▶ 50GB Storage
    Cost: ~$30/month

Large (High Traffic)
├─▶ 4 vCPU
├─▶ 8GB RAM
└─▶ 100GB Storage
    Cost: ~$60/month
```

---

## 🎯 Deployment Decision Matrix

| Criteria | n8n Cloud | Self-Hosted | Serverless |
|----------|-----------|-------------|------------|
| **Setup Time** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| **Cost (Low Traffic)** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Cost (High Traffic)** | ⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐ |
| **Control** | ⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Scalability** | ⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ |
| **Maintenance** | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐⭐⭐ |
| **Customization** | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ |
| **Security** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ |

**Legend:** ⭐⭐⭐⭐⭐ = Excellent, ⭐ = Poor

---

## 📚 Related Documentation

- **[Production Deployment Guide](PRODUCTION_DEPLOYMENT_GUIDE.md)** - Complete deployment instructions
- **[Production API Setup Guide](PRODUCTION_API_SETUP_GUIDE.md)** - API configuration
- **[Deployment Status](DEPLOYMENT_STATUS.md)** - Deployment checklist
- **[Deployment Complete](DEPLOYMENT_COMPLETE.md)** - Package overview

---

**Choose the architecture that best fits your needs and follow the corresponding deployment guide!**
