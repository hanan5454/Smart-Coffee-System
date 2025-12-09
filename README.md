# Smart Coffee Brewing System

An intelligent, health-aware coffee recommendation system that integrates health data, weather conditions, and AI to provide personalized beverage suggestions.

## 🎯 Overview

This system uses n8n workflow automation to:
- Fetch sleep duration and resting heart rate from Google Fit
- Retrieve current weather conditions from OpenWeatherMap
- Generate personalized recommendations using OpenAI GPT-3.5-turbo
- Send recommendations via email
- Trigger automated brewing via coffee machine API

## 📋 Features

- **Health-Aware Recommendations**: Analyzes sleep and heart rate data
- **Weather-Adaptive**: Adjusts recommendations based on temperature
- **AI-Powered**: Uses GPT-3.5-turbo for intelligent messaging
- **Automated Brewing**: Integrates with coffee machine API
- **Web Dashboard**: Real-time display of metrics and recommendations
- **Comprehensive Testing**: Property-based and integration tests

## 🏗️ Architecture

```
[Health Data] → [Weather Data] → [AI Processing] → [Email + Coffee Machine]
     ↓                ↓                 ↓                    ↓
  Google Fit    OpenWeatherMap      OpenAI           SMTP + HTTP API
```

## 🚀 Quick Start

### Prerequisites

- Node.js v14+
- n8n (`npm install -g n8n`)
- Python 3 (for dashboard server)

### 1. Start Mock Coffee Machine API

```bash
cd mock-coffee-api
npm install
npm start
```

### 2. Start n8n

```bash
n8n start
```

Navigate to http://localhost:5678

### 3. Import Workflow

**Choose your workflow**:
- `n8n-workflow-template.json` - Basic workflow for learning
- `n8n-workflow-enhanced.json` - Production-ready with validation, testing, and logging

**To import**:
1. Open n8n
2. Click "Import from File"
3. Select your chosen workflow file
4. Click "Execute Workflow" to test

**Recommended**: Use the enhanced workflow for production deployments!

### 4. Open Dashboard

```bash
cd dashboard
python -m http.server 8080
```

Navigate to http://localhost:8080

## 📁 Project Structure

```
.
├── .kiro/
│   ├── specs/
│   │   └── smart-coffee-workflow/
│   │       ├── requirements.md      # Formal requirements
│   │       ├── design.md            # Architecture & design
│   │       └── tasks.md             # Implementation tasks
│   └── steering/
│       ├── product.md               # Product overview
│       ├── tech.md                  # Tech stack
│       └── structure.md             # Project structure
├── mock-coffee-api/
│   ├── server.js                    # Express API server
│   ├── package.json
│   └── README.md
├── dashboard/
│   ├── index.html                   # Dashboard UI
│   ├── styles.css                   # Styling
│   ├── app.js                       # Frontend logic
│   └── README.md
├── n8n-workflow-template.json       # Basic n8n workflow
├── n8n-workflow-enhanced.json       # Enhanced workflow (validation, testing, logging)
├── WORKFLOW_ENHANCEMENTS.md         # Enhancement guide
├── WORKFLOW_COMPARISON.md           # Original vs Enhanced comparison
├── INTEGRATION_TESTING.md           # Complete test guide
├── QUICK_START.md                   # Fast setup guide
└── README.md                        # This file
```

## 🧪 Testing

### Quick Test

```bash
# Test coffee machine API
curl -X POST http://localhost:3000/v1/prepare \
  -H "Content-Type: application/json" \
  -d '{"command":"START_PREP","recipe_name":"Espresso"}'
```

### Full Integration Testing

Follow the comprehensive checklist in `INTEGRATION_TESTING.md`:
- Mock API verification
- n8n workflow execution
- Email delivery
- Coffee machine integration
- Dashboard functionality
- Edge case testing
- Error handling

## 🎨 Recommendation Logic

### Urgent Conditions (Decaf/Herbal Tea)
- Sleep < 7 hours (420 minutes), OR
- Resting heart rate > 85 BPM

### Optimal Conditions (Espresso/Americano)
- Sleep ≥ 7 hours, AND
- Resting heart rate ≤ 85 BPM

### Temperature Modifier
- Temperature > 25°C → Iced version

### Examples

| Sleep | Heart Rate | Temp | Recommendation |
|-------|-----------|------|----------------|
| 450 min | 72 BPM | 22°C | Espresso |
| 380 min | 75 BPM | 20°C | Decaf |
| 450 min | 90 BPM | 18°C | Herbal Tea |
| 480 min | 68 BPM | 32°C | Iced Americano |
| 360 min | 95 BPM | 35°C | Iced Herbal Tea |

## 📚 Documentation

### Specifications
- **Requirements**: `.kiro/specs/smart-coffee-workflow/requirements.md`
  - User stories and acceptance criteria
  - EARS-formatted requirements
  - Glossary of terms

- **Design**: `.kiro/specs/smart-coffee-workflow/design.md`
  - Architecture diagrams
  - Data models
  - 11 correctness properties
  - Error handling strategy
  - Testing approach

- **Tasks**: `.kiro/specs/smart-coffee-workflow/tasks.md`
  - 14 major implementation tasks
  - 40+ sub-tasks
  - Property-based test mappings
  - Requirement traceability

### Guides
- **Quick Start**: `QUICK_START.md` - Get running in 5 minutes
- **Integration Testing**: `INTEGRATION_TESTING.md` - Complete test checklist
- **Production Setup**: `PRODUCTION_API_SETUP_GUIDE.md` - Real API integration guide
- **API Documentation**: `mock-coffee-api/README.md`
- **Dashboard Guide**: `dashboard/README.md`

## 🔧 Configuration

### Environment Variables

```bash
# n8n Configuration
N8N_PORT=5678
N8N_PROTOCOL=http
N8N_HOST=localhost

# Coffee Machine API
COFFEE_API_URL=http://localhost:3000/v1/prepare

# Email Configuration (for production)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# API Keys (for production)
GOOGLE_FIT_CLIENT_ID=your-client-id
GOOGLE_FIT_CLIENT_SECRET=your-client-secret
OPENWEATHER_API_KEY=your-api-key
OPENAI_API_KEY=your-api-key
```

### Dashboard Configuration

Edit `dashboard/app.js`:

```javascript
const COFFEE_API_URL = 'http://localhost:3000/v1/prepare';
const COFFEE_API_HEALTH_URL = 'http://localhost:3000/health';
```

## 🚢 Deployment

### Quick Deployment (Development)

Get started in 5 minutes with automated deployment:

**Windows:**
```powershell
.\deploy.ps1
```

**Linux/Mac:**
```bash
chmod +x deploy.sh
./deploy.sh
```

Select option 1 (Development) for local testing with mock data.

### Production Deployment

**The system is production-ready!** Choose your deployment path:

📖 **[Complete Deployment Package](DEPLOYMENT_COMPLETE.md)** ⭐ **START HERE**
- Overview of all deployment options
- Quick start instructions
- Documentation structure
- Cost comparisons

📖 **[Production Deployment Guide](PRODUCTION_DEPLOYMENT_GUIDE.md)**
- Complete step-by-step deployment walkthrough
- n8n Cloud and self-hosted options
- Server setup and configuration
- SSL/HTTPS setup
- Monitoring and alerting
- Security best practices
- Backup and recovery

📖 **[Production API Setup Guide](PRODUCTION_API_SETUP_GUIDE.md)**
- API credential setup (Google Fit, OpenWeatherMap, OpenAI, SMTP)
- n8n node configuration examples
- Cost estimates and optimization tips
- Troubleshooting common issues

📖 **[Deployment Status Tracker](DEPLOYMENT_STATUS.md)**
- Complete deployment checklist (50+ items)
- Deployment timeline (5-7 days)
- Success metrics
- Rollback plan

### Deployment Options

| Option | Setup Time | Cost | Best For |
|--------|-----------|------|----------|
| **Development** | 5 minutes | Free | Testing, demos |
| **n8n Cloud + Netlify** | 2-4 hours | ~$20/month | Quick production |
| **Self-hosted** | 1-2 days | ~$30/month | Full control |
| **Fully Serverless** | 2-4 hours | ~$50/month | Enterprise scale |

### Recommended Hosting

- **n8n**: n8n Cloud (easiest), AWS, DigitalOcean, or self-hosted
- **Coffee Machine API**: Same server as n8n, AWS Lambda, or Google Cloud Functions
- **Dashboard**: Netlify, Vercel, GitHub Pages, or static hosting

## 🐛 Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9  # Mac/Linux
netstat -ano | findstr :3000   # Windows
```

**n8n Workflow Fails**
- Check node configurations
- Verify API URLs are correct
- Review error messages in node output
- Check credentials are set up

**Dashboard Not Loading**
- Hard refresh: Ctrl+Shift+R
- Check browser console for errors
- Verify API is running

**Coffee Machine API Not Responding**
- Check if server is running
- Verify CORS is enabled
- Check port configuration

See `INTEGRATION_TESTING.md` for detailed troubleshooting.

## 🧪 Testing Strategy

### Unit Tests
- Individual node functionality
- Data validation logic
- Error handling paths

### Property-Based Tests
- 11 correctness properties
- 100+ iterations per property
- Generators for health, weather, and API data
- Boundary value testing

### Integration Tests
- End-to-end workflow execution
- API integration verification
- Email delivery confirmation
- Dashboard functionality

## 🤝 Contributing

This project follows specification-driven development:

1. Review requirements in `.kiro/specs/smart-coffee-workflow/requirements.md`
2. Check design in `.kiro/specs/smart-coffee-workflow/design.md`
3. Follow tasks in `.kiro/specs/smart-coffee-workflow/tasks.md`
4. Write tests for correctness properties
5. Ensure all tests pass before submitting

## 📄 License

MIT

## 🙏 Acknowledgments

- **n8n** - Workflow automation platform
- **Google Fit** - Health data API
- **OpenWeatherMap** - Weather data API
- **OpenAI** - GPT-3.5-turbo language model

## 📞 Support

For issues or questions:
1. Check `INTEGRATION_TESTING.md` troubleshooting section
2. Review documentation in `.kiro/specs/`
3. Check n8n community forums
4. Review API documentation

---

**Built with ☕ and ❤️**
