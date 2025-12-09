# Production Deployment Guide

**Smart Coffee Brewing System - Production Deployment**

This guide walks you through deploying the complete system to production, including the n8n workflow, coffee machine API, and web dashboard.

---

## 📋 Pre-Deployment Checklist

Before deploying to production, ensure you have:

- [ ] Reviewed `PRODUCTION_API_SETUP_GUIDE.md` for API configuration
- [ ] All API credentials ready (Google Fit, OpenWeatherMap, OpenAI, SMTP)
- [ ] Hosting environment selected and configured
- [ ] Domain names configured (if applicable)
- [ ] SSL certificates ready (for HTTPS)
- [ ] Monitoring and alerting tools set up
- [ ] Backup and rollback plan prepared

---

## 🏗️ Architecture Overview

### Production Components

```
┌─────────────────────────────────────────────────────────────┐
│                     Production Environment                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐      ┌──────────────┐      ┌───────────┐ │
│  │   n8n        │─────▶│  Coffee API  │◀─────│ Dashboard │ │
│  │  Workflow    │      │   Server     │      │    UI     │ │
│  └──────────────┘      └──────────────┘      └───────────┘ │
│         │                      │                             │
│         │                      │                             │
│         ▼                      ▼                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              External APIs                            │  │
│  │  • Google Fit  • OpenWeatherMap  • OpenAI  • SMTP   │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Deployment Steps

### Step 1: Deploy n8n Workflow

#### Option A: n8n Cloud (Recommended for Beginners)

1. **Sign up for n8n Cloud**
   - Visit https://n8n.io/cloud/
   - Create an account
   - Choose a plan (Starter plan is sufficient)

2. **Import Workflow**
   - Log into your n8n Cloud instance
   - Click "Import from File"
   - Upload `n8n-workflow-enhanced.json`
   - Click "Import"

3. **Configure Credentials**
   - Follow `PRODUCTION_API_SETUP_GUIDE.md` to set up:
     - Google Fit OAuth2
     - OpenWeatherMap API key
     - OpenAI API key
     - SMTP credentials

4. **Replace Mock Nodes**
   - Delete mock data nodes
   - Add real API nodes (see `PRODUCTION_API_SETUP_GUIDE.md`)
   - Connect nodes properly

5. **Set Up Schedule**
   - Replace Manual Trigger with Schedule Trigger
   - Set cron expression: `0 7 * * *` (daily at 7 AM)
   - Save workflow

6. **Test Execution**
   - Click "Execute Workflow" manually
   - Verify all nodes execute successfully
   - Check email delivery
   - Verify coffee machine API receives request

#### Option B: Self-Hosted n8n

1. **Choose Hosting Provider**
   - AWS EC2
   - DigitalOcean Droplet
   - Google Cloud Compute Engine
   - Azure VM

2. **Server Requirements**
   - OS: Ubuntu 20.04 LTS or later
   - RAM: 2GB minimum (4GB recommended)
   - CPU: 1 vCPU minimum (2 vCPU recommended)
   - Storage: 20GB minimum
   - Node.js: v14 or later

3. **Install n8n**
   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y
   
   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt install -y nodejs
   
   # Install n8n globally
   sudo npm install -g n8n
   
   # Create n8n user
   sudo useradd -m -s /bin/bash n8n
   
   # Create data directory
   sudo mkdir -p /home/n8n/.n8n
   sudo chown -R n8n:n8n /home/n8n/.n8n
   ```

4. **Configure n8n**
   ```bash
   # Create environment file
   sudo nano /home/n8n/.n8n/.env
   ```
   
   Add:
   ```bash
   N8N_PORT=5678
   N8N_PROTOCOL=https
   N8N_HOST=your-domain.com
   WEBHOOK_URL=https://your-domain.com/
   N8N_BASIC_AUTH_ACTIVE=true
   N8N_BASIC_AUTH_USER=admin
   N8N_BASIC_AUTH_PASSWORD=your-secure-password
   ```

5. **Set Up SSL with Let's Encrypt**
   ```bash
   # Install Certbot
   sudo apt install -y certbot
   
   # Get SSL certificate
   sudo certbot certonly --standalone -d your-domain.com
   ```

6. **Create systemd Service**
   ```bash
   sudo nano /etc/systemd/system/n8n.service
   ```
   
   Add:
   ```ini
   [Unit]
   Description=n8n workflow automation
   After=network.target
   
   [Service]
   Type=simple
   User=n8n
   ExecStart=/usr/bin/n8n start
   Restart=on-failure
   Environment="N8N_PORT=5678"
   Environment="N8N_PROTOCOL=https"
   Environment="N8N_HOST=your-domain.com"
   
   [Install]
   WantedBy=multi-user.target
   ```

7. **Start n8n Service**
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable n8n
   sudo systemctl start n8n
   sudo systemctl status n8n
   ```

8. **Configure Nginx Reverse Proxy**
   ```bash
   sudo apt install -y nginx
   sudo nano /etc/nginx/sites-available/n8n
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       return 301 https://$server_name$request_uri;
   }
   
   server {
       listen 443 ssl http2;
       server_name your-domain.com;
       
       ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;
       
       location / {
           proxy_pass http://localhost:5678;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
   
   Enable site:
   ```bash
   sudo ln -s /etc/nginx/sites-available/n8n /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

9. **Import and Configure Workflow**
   - Access n8n at https://your-domain.com
   - Import workflow
   - Configure credentials
   - Replace mock nodes
   - Set up schedule
   - Test execution

---

### Step 2: Deploy Coffee Machine API

#### Option A: Same Server as n8n

1. **Copy API Files**
   ```bash
   # On your local machine
   scp -r mock-coffee-api user@your-server:/home/n8n/
   ```

2. **Install Dependencies**
   ```bash
   # On server
   cd /home/n8n/mock-coffee-api
   npm install --production
   ```

3. **Configure Environment**
   ```bash
   nano .env
   ```
   
   Add:
   ```bash
   PORT=3000
   NODE_ENV=production
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   RECIPIENT_EMAIL=your-email@gmail.com
   ```

4. **Create systemd Service**
   ```bash
   sudo nano /etc/systemd/system/coffee-api.service
   ```
   
   Add:
   ```ini
   [Unit]
   Description=Coffee Machine API
   After=network.target
   
   [Service]
   Type=simple
   User=n8n
   WorkingDirectory=/home/n8n/mock-coffee-api
   ExecStart=/usr/bin/node server.js
   Restart=on-failure
   Environment="NODE_ENV=production"
   
   [Install]
   WantedBy=multi-user.target
   ```

5. **Start Service**
   ```bash
   sudo systemctl daemon-reload
   sudo systemctl enable coffee-api
   sudo systemctl start coffee-api
   sudo systemctl status coffee-api
   ```

6. **Configure Nginx (if exposing publicly)**
   ```bash
   sudo nano /etc/nginx/sites-available/coffee-api
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name api.your-domain.com;
       return 301 https://$server_name$request_uri;
   }
   
   server {
       listen 443 ssl http2;
       server_name api.your-domain.com;
       
       ssl_certificate /etc/letsencrypt/live/api.your-domain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/api.your-domain.com/privkey.pem;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

#### Option B: Separate Microservice (Recommended for Scale)

Deploy to a serverless platform:

**AWS Lambda + API Gateway:**
1. Package API as Lambda function
2. Create API Gateway endpoint
3. Configure environment variables
4. Deploy and test

**Google Cloud Functions:**
1. Convert Express app to Cloud Function
2. Deploy with `gcloud functions deploy`
3. Configure environment variables
4. Get function URL

**Vercel/Netlify:**
1. Add `vercel.json` or `netlify.toml`
2. Connect GitHub repository
3. Configure environment variables
4. Deploy automatically on push

---

### Step 3: Deploy Web Dashboard

#### Option A: Static Hosting (Recommended)

**Netlify:**
1. Sign up at https://netlify.com
2. Drag and drop `frontend` folder
3. Configure environment variables:
   ```
   COFFEE_API_URL=https://api.your-domain.com/v1/prepare
   ```
4. Get deployment URL

**Vercel:**
1. Install Vercel CLI: `npm install -g vercel`
2. Navigate to frontend folder: `cd frontend`
3. Deploy: `vercel --prod`
4. Configure environment variables in dashboard

**GitHub Pages:**
1. Create GitHub repository
2. Push frontend files
3. Enable GitHub Pages in settings
4. Update API URLs to production endpoints

#### Option B: Same Server as n8n

1. **Copy Dashboard Files**
   ```bash
   scp -r frontend user@your-server:/var/www/dashboard
   ```

2. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/dashboard
   ```
   
   Add:
   ```nginx
   server {
       listen 80;
       server_name dashboard.your-domain.com;
       return 301 https://$server_name$request_uri;
   }
   
   server {
       listen 443 ssl http2;
       server_name dashboard.your-domain.com;
       
       ssl_certificate /etc/letsencrypt/live/dashboard.your-domain.com/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/dashboard.your-domain.com/privkey.pem;
       
       root /var/www/dashboard;
       index index.html;
       
       location / {
           try_files $uri $uri/ =404;
       }
   }
   ```

3. **Enable Site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/dashboard /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl reload nginx
   ```

4. **Update API URLs**
   Edit `frontend/app.js`:
   ```javascript
   const COFFEE_API_URL = 'https://api.your-domain.com/v1/prepare';
   const COFFEE_API_HEALTH_URL = 'https://api.your-domain.com/health';
   ```

---

## 🔒 Security Considerations

### 1. API Keys and Credentials

- ✅ Store in environment variables, never in code
- ✅ Use n8n's credential system for workflow credentials
- ✅ Rotate keys regularly
- ✅ Use least-privilege access
- ✅ Enable API key restrictions (IP, domain)

### 2. HTTPS/SSL

- ✅ Use SSL certificates for all endpoints
- ✅ Redirect HTTP to HTTPS
- ✅ Use strong cipher suites
- ✅ Enable HSTS headers

### 3. Authentication

- ✅ Enable n8n basic auth or OAuth
- ✅ Use strong passwords
- ✅ Implement rate limiting
- ✅ Monitor for suspicious activity

### 4. Network Security

- ✅ Configure firewall rules
- ✅ Use security groups (AWS) or firewall rules (GCP)
- ✅ Limit SSH access
- ✅ Use VPN for admin access

### 5. Data Privacy

- ✅ Comply with GDPR/CCPA if applicable
- ✅ Encrypt sensitive data at rest
- ✅ Implement data retention policies
- ✅ Provide user data export/deletion

---

## 📊 Monitoring and Alerting

### 1. Application Monitoring

**n8n Workflow:**
- Monitor execution success/failure rates
- Track execution duration
- Alert on consecutive failures
- Log all errors with context

**Coffee Machine API:**
- Monitor request rate
- Track response times
- Alert on 5xx errors
- Monitor email delivery success

**Dashboard:**
- Monitor page load times
- Track user interactions
- Monitor API call success rates

### 2. Infrastructure Monitoring

**Server Metrics:**
- CPU usage
- Memory usage
- Disk space
- Network traffic

**Tools:**
- Prometheus + Grafana
- Datadog
- New Relic
- AWS CloudWatch
- Google Cloud Monitoring

### 3. Alerting Rules

Set up alerts for:
- Workflow execution failures (>3 consecutive)
- API response time >5 seconds
- Server CPU >80% for 5 minutes
- Disk space <10% remaining
- SSL certificate expiring in <30 days

### 4. Logging

**Centralized Logging:**
- Use ELK Stack (Elasticsearch, Logstash, Kibana)
- Or Loki + Grafana
- Or cloud provider logging (CloudWatch, Stackdriver)

**Log Levels:**
- ERROR: Failures requiring immediate attention
- WARN: Potential issues
- INFO: Normal operations
- DEBUG: Detailed troubleshooting info

---

## 🔄 Backup and Disaster Recovery

### 1. n8n Workflow Backup

**Automated Backup:**
```bash
# Create backup script
nano /home/n8n/backup-workflow.sh
```

Add:
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/n8n/backups"
mkdir -p $BACKUP_DIR

# Export workflow
n8n export:workflow --all --output=$BACKUP_DIR/workflow_$DATE.json

# Keep only last 30 days
find $BACKUP_DIR -name "workflow_*.json" -mtime +30 -delete
```

**Schedule with cron:**
```bash
crontab -e
```

Add:
```
0 2 * * * /home/n8n/backup-workflow.sh
```

### 2. Database Backup

If using PostgreSQL for n8n:
```bash
# Backup script
pg_dump -U n8n n8n_db > /backups/n8n_db_$(date +%Y%m%d).sql
```

### 3. Configuration Backup

Backup:
- Environment files
- Nginx configurations
- SSL certificates
- systemd service files

### 4. Disaster Recovery Plan

1. **Document Recovery Steps**
   - Server provisioning
   - Software installation
   - Configuration restoration
   - Data restoration
   - Testing procedures

2. **Test Recovery Regularly**
   - Quarterly recovery drills
   - Document recovery time
   - Update procedures as needed

3. **Maintain Off-Site Backups**
   - Use cloud storage (S3, Google Cloud Storage)
   - Encrypt backups
   - Test restoration from off-site backups

---

## 📈 Performance Optimization

### 1. n8n Workflow

- Use webhook triggers instead of polling when possible
- Implement caching for weather data
- Batch API requests where applicable
- Optimize function node code

### 2. Coffee Machine API

- Enable gzip compression
- Implement response caching
- Use connection pooling for database
- Optimize email sending (queue if needed)

### 3. Dashboard

- Minify JavaScript and CSS
- Enable browser caching
- Use CDN for static assets
- Implement lazy loading

### 4. Infrastructure

- Use CDN (CloudFlare, AWS CloudFront)
- Enable HTTP/2
- Implement load balancing if needed
- Use auto-scaling for traffic spikes

---

## 💰 Cost Estimation

### Monthly Costs (Estimated)

**n8n Cloud:**
- Starter Plan: $20/month
- Pro Plan: $50/month

**Self-Hosted n8n:**
- DigitalOcean Droplet (2GB): $12/month
- AWS EC2 t3.small: ~$15/month
- Domain name: ~$12/year
- SSL certificate: Free (Let's Encrypt)

**API Costs:**
- Google Fit: Free
- OpenWeatherMap: Free (up to 1,000 calls/day)
- OpenAI: ~$0.06/month (daily execution)
- SMTP: Free (Gmail) or $5-10/month (SendGrid, Mailgun)

**Dashboard Hosting:**
- Netlify/Vercel: Free tier sufficient
- GitHub Pages: Free

**Total Estimated Cost:**
- **Minimum:** ~$12/month (self-hosted, free APIs)
- **Recommended:** ~$30-40/month (n8n Cloud, all free APIs)
- **Enterprise:** $100+/month (dedicated servers, premium APIs)

---

## ✅ Post-Deployment Checklist

### Immediate (Day 1)

- [ ] All services running and accessible
- [ ] SSL certificates valid
- [ ] Workflow executes successfully
- [ ] Email delivery working
- [ ] Coffee machine API responding
- [ ] Dashboard loads and functions
- [ ] Monitoring and alerting configured
- [ ] Backups scheduled

### Short-term (Week 1)

- [ ] Monitor for errors and issues
- [ ] Verify scheduled executions
- [ ] Check email deliverability
- [ ] Review logs for anomalies
- [ ] Test disaster recovery
- [ ] Document any issues and resolutions

### Long-term (Month 1)

- [ ] Review performance metrics
- [ ] Optimize based on usage patterns
- [ ] Update documentation
- [ ] Plan feature enhancements
- [ ] Review and optimize costs
- [ ] Conduct security audit

---

## 🐛 Troubleshooting

### Workflow Not Executing

**Check:**
1. Schedule trigger is active
2. Credentials are valid
3. API endpoints are accessible
4. No rate limit issues
5. Review execution logs

**Fix:**
- Manually execute to test
- Check each node individually
- Verify API credentials
- Check network connectivity

### Email Not Sending

**Check:**
1. SMTP credentials correct
2. App password (not regular password)
3. Less secure apps enabled (Gmail)
4. Firewall not blocking port 587
5. Email not in spam folder

**Fix:**
- Test SMTP connection separately
- Use different SMTP provider
- Check email logs
- Verify recipient email

### Coffee Machine API Not Responding

**Check:**
1. Service is running: `systemctl status coffee-api`
2. Port is open: `netstat -tulpn | grep 3000`
3. Logs: `journalctl -u coffee-api -f`
4. Network connectivity

**Fix:**
- Restart service: `systemctl restart coffee-api`
- Check firewall rules
- Verify environment variables
- Test with curl

### Dashboard Not Loading

**Check:**
1. Static files deployed correctly
2. API URLs are correct
3. CORS enabled on API
4. Browser console for errors
5. Network tab for failed requests

**Fix:**
- Hard refresh (Ctrl+Shift+R)
- Check API endpoints
- Verify CORS configuration
- Update API URLs

---

## 📞 Support and Maintenance

### Regular Maintenance Tasks

**Daily:**
- Monitor execution logs
- Check for errors
- Verify email delivery

**Weekly:**
- Review performance metrics
- Check disk space
- Update dependencies (if needed)

**Monthly:**
- Review and rotate API keys
- Update SSL certificates (if needed)
- Review and optimize costs
- Security audit

**Quarterly:**
- Test disaster recovery
- Update documentation
- Review and update monitoring
- Plan feature enhancements

### Getting Help

1. **Check Documentation**
   - This guide
   - `PRODUCTION_API_SETUP_GUIDE.md`
   - `INTEGRATION_TESTING.md`
   - n8n documentation

2. **Review Logs**
   - n8n execution logs
   - API server logs
   - System logs
   - Browser console

3. **Community Support**
   - n8n community forum
   - Stack Overflow
   - GitHub issues

---

## 🎉 Congratulations!

Your Smart Coffee Brewing System is now deployed to production!

**What's Next:**
1. Monitor the first few executions
2. Gather user feedback
3. Plan enhancements
4. Enjoy your automated coffee recommendations! ☕

---

**Remember:** Start small, monitor closely, and scale as needed. Good luck with your deployment!
