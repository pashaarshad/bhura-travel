# ✈️ Bhurar Travel - Flight Booking Platform

<div align="center">
  <img src="public/images/logo_bhurar.png" alt="Bhurar Travel Logo" width="200"/>
  
  **Modern Flight-Tech Booking Platform**
  
  *Trust • Global Travel • Guidance • Modern Technology*
</div>

---

## 📋 Project Summary

**Bhurar Travel** is a modern, premium flight booking platform built with Next.js. It features a sleek dark theme matching the brand identity, with cyan/blue/purple gradient accents for a flight-tech platform feel.

### 🏗️ Architecture

| Layer | Technology | Description |
|-------|------------|-------------|
| **Frontend** | Next.js 16.1.6 + React 19 | Server-side rendering, App Router |
| **Styling** | CSS Modules + Custom Design System | Bhurar brand colors, glassmorphism |
| **State** | Zustand + React Query | Client-side state management |
| **Payment** | PayPal SDK | Secure payment processing |
| **Email** | Resend API | Booking confirmations |
| **PDF** | @react-pdf/renderer | Ticket generation |

### ❓ Backend?

**No traditional backend!** This project uses:
- ✅ **Next.js API Routes** (`/api/*`) - Server-side logic
- ✅ **Third-party APIs** - PayPal, Resend
- ✅ **Static/Mock Data** - Flight data (can be connected to real APIs)

---

## 🛠️ Technology Stack

### Core Technologies
```
├── Next.js 16.1.6        # React Framework with App Router
├── React 19.2.3          # UI Library
├── TypeScript 5          # Type Safety
└── CSS Modules           # Scoped Styling
```

### Dependencies
```
├── @paypal/react-paypal-js  # PayPal Payment Integration
├── @react-pdf/renderer      # PDF Ticket Generation
├── @tanstack/react-query    # Data Fetching & Caching
├── date-fns                 # Date Manipulation
├── resend                   # Email Service
├── uuid                     # Unique ID Generation
└── zustand                  # State Management
```

### Development Tools
```
├── ESLint + Prettier     # Code Quality
├── Husky                 # Git Hooks
└── TypeScript            # Type Checking
```

---

## 🔐 Environment Variables

### Required Variables

Create a `.env.local` file in the project root:

```bash
# Email Service (Resend)
RESEND_API_KEY=your_resend_api_key_here

# PayPal Integration (Sandbox for testing, Live for production)
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id_here
PAYPAL_CLIENT_SECRET=your_paypal_client_secret_here

# Optional: Custom email domain
# RESEND_FROM_EMAIL=bookings@yourdomain.com
```

### Variable Types

| Variable | Type | Exposed to | Description |
|----------|------|------------|-------------|
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | Public | Browser | PayPal Client ID (safe to expose) |
| `PAYPAL_CLIENT_SECRET` | Private | Server Only | PayPal Secret (NEVER expose) |
| `RESEND_API_KEY` | Private | Server Only | Email API Key (NEVER expose) |

### 🔒 Security Rules

1. **NEVER commit `.env.local`** to Git (already in `.gitignore`)
2. **Private variables** (without `NEXT_PUBLIC_`) are server-side only
3. **Rotate keys** after accidental exposure
4. **Use production keys** only in production environment

---

## 💻 Local Development

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn

### Setup Steps

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/bhura-travel.git
cd bhura-travel

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env.local
# Edit .env.local with your API keys

# 4. Run development server
npm run dev

# 5. Open in browser
# http://localhost:3000
```

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Turbopack) |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🚀 Deployment Guide: Hostinger VPS Cloud

### 📋 Requirements

- Hostinger Cloud Startup Plan (or higher)
- SSH access to your VPS
- Domain name (optional but recommended)

---

### Step 1: Prepare Your VPS

SSH into your Hostinger VPS:

```bash
ssh root@your-vps-ip
```

Install required software:

```bash
# Update system packages
apt update && apt upgrade -y

# Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
apt install -y nodejs

# Verify installation
node -v  # Should show v20.x.x
npm -v   # Should show 10.x.x

# Install PM2 (Process Manager)
npm install -g pm2

# Install Nginx (Reverse Proxy)
apt install -y nginx

# Install Git
apt install -y git
```

---

### Step 2: Clone & Setup Project

```bash
# Create app directory
mkdir -p /var/www
cd /var/www

# Clone your repository
git clone https://github.com/yourusername/bhura-travel.git
cd bhura-travel

# Install dependencies
npm install
```

---

### Step 3: Configure Environment Variables (IMPORTANT!)

**Option A: Create .env.local directly on server**

```bash
# Create .env.local file
nano /var/www/bhura-travel/.env.local
```

Add your environment variables:

```bash
RESEND_API_KEY=re_your_actual_key_here
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_live_paypal_client_id
PAYPAL_CLIENT_SECRET=your_live_paypal_secret
```

Save: `Ctrl + X`, then `Y`, then `Enter`

**Option B: Use PM2 Ecosystem File (Recommended)**

```bash
# Create ecosystem.config.js
nano /var/www/bhura-travel/ecosystem.config.js
```

Add the following:

```javascript
module.exports = {
  apps: [{
    name: 'bhura-travel',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/bhura-travel',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    env_production: {
      NODE_ENV: 'production',
      PORT: 3000,
      RESEND_API_KEY: 'your_resend_api_key_here',
      NEXT_PUBLIC_PAYPAL_CLIENT_ID: 'your_paypal_client_id',
      PAYPAL_CLIENT_SECRET: 'your_paypal_secret'
    }
  }]
}
```

Save and exit.

**🔐 Security: Protect the ecosystem file**

```bash
chmod 600 /var/www/bhura-travel/ecosystem.config.js
```

---

### Step 4: Build the Application

```bash
cd /var/www/bhura-travel

# Build for production
npm run build
```

This creates an optimized `.next` folder.

---

### Step 5: Start with PM2

**Option A: Using .env.local**

```bash
pm2 start npm --name "bhura-travel" -- start
```

**Option B: Using ecosystem file**

```bash
pm2 start ecosystem.config.js --env production
```

**Configure PM2 to start on boot:**

```bash
pm2 startup
pm2 save
```

**Useful PM2 commands:**

```bash
pm2 status          # Check status
pm2 logs bhura-travel  # View logs
pm2 restart bhura-travel  # Restart app
pm2 stop bhura-travel     # Stop app
pm2 delete bhura-travel   # Remove from PM2
```

---

### Step 6: Configure Nginx Reverse Proxy

Create Nginx configuration:

```bash
nano /etc/nginx/sites-available/bhura-travel
```

Add the following (replace `yourdomain.com`):

```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;

        # Timeouts
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Static files caching
    location /_next/static {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    location /images {
        proxy_pass http://localhost:3000;
        add_header Cache-Control "public, max-age=86400";
    }
}
```

Enable the site:

```bash
# Create symlink
ln -s /etc/nginx/sites-available/bhura-travel /etc/nginx/sites-enabled/

# Test configuration
nginx -t

# Restart Nginx
systemctl restart nginx
```

---

### Step 7: Setup SSL (HTTPS) with Let's Encrypt

```bash
# Install Certbot
apt install -y certbot python3-certbot-nginx

# Get SSL certificate
certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal (already configured by certbot)
certbot renew --dry-run
```

---

### Step 8: Configure Firewall

```bash
# Enable UFW
ufw enable

# Allow necessary ports
ufw allow 22/tcp      # SSH
ufw allow 80/tcp      # HTTP
ufw allow 443/tcp     # HTTPS

# Check status
ufw status
```

---

### Step 9: Point Domain to VPS

In Hostinger DNS settings or your domain registrar:

| Type | Name | Value |
|------|------|-------|
| A | @ | your-vps-ip |
| A | www | your-vps-ip |

Wait 5-10 minutes for DNS propagation.

---

## 🔄 Updating the Application

When you push new code to GitHub:

```bash
# SSH into server
ssh root@your-vps-ip

# Navigate to project
cd /var/www/bhura-travel

# Pull latest changes
git pull origin main

# Install any new dependencies
npm install

# Rebuild
npm run build

# Restart PM2
pm2 restart bhura-travel
```

### Automated Deployment (Optional)

Create a deployment script:

```bash
nano /var/www/bhura-travel/deploy.sh
```

```bash
#!/bin/bash
cd /var/www/bhura-travel
git pull origin main
npm install
npm run build
pm2 restart bhura-travel
echo "✅ Deployment complete!"
```

```bash
chmod +x /var/www/bhura-travel/deploy.sh
```

---

## 📊 Monitoring

### PM2 Monitoring

```bash
pm2 monit        # Real-time monitoring
pm2 logs         # View all logs
pm2 info bhura-travel  # App details
```

### Nginx Logs

```bash
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

---

## 🎨 Brand Design System

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Dark Blue | `#081B3A` | Main background |
| Navy | `#0A2A66` | Cards, sections |
| Cyan | `#19E6FF` | CTAs, highlights |
| Blue | `#1FA2FF` | Buttons |
| Purple | `#6A4CFF` | Gradient accent |
| White | `#EAF6FF` | Text on dark |
| Muted | `#8FAED6` | Secondary text |

### Signature Gradient

```css
background: linear-gradient(135deg, #19E6FF 0%, #1FA2FF 45%, #6A4CFF 100%);
```

---

## 🔧 Troubleshooting

### Common Issues

**1. Port 3000 already in use**
```bash
lsof -i :3000
kill -9 <PID>
```

**2. PM2 not starting on boot**
```bash
pm2 startup
pm2 save
```

**3. Nginx 502 Bad Gateway**
```bash
# Check if Node app is running
pm2 status

# Check Nginx error logs
tail -f /var/log/nginx/error.log
```

**4. SSL certificate issues**
```bash
certbot renew --force-renewal
systemctl reload nginx
```

---

## 📝 License

This project is proprietary software owned by Bhurar Travel.

---

## 👨‍💻 Author

**Bhurar Travel Team**

---

<div align="center">
  <p>Built with ❤️ using Next.js</p>
  <p>© 2026 Bhurar Travel. All rights reserved.</p>
</div>
