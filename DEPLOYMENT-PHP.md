# 🚀 Bhurar Travel - PHP Backend Deployment Guide

## 📋 Branch: `php/bhura-travel`

This branch contains the static export version of Bhurar Travel with PHP backend for hosting on **Hostinger Cloud Startup** (shared hosting).

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    CLOUD STARTUP                         │
├─────────────────────────────────────────────────────────┤
│                                                          │
│   STATIC FRONTEND           PHP BACKEND                 │
│   ────────────────          ───────────                 │
│   • HTML pages              • /api/config.php           │
│   • CSS styles              • /api/paypal/auth.php      │
│   • JavaScript              • /api/paypal/create-order  │
│   • Images/Assets           • /api/paypal/capture-order │
│                             • /api/send-email.php       │
│                             • /api/booking-confirmation │
│                                                          │
│   All served from the same hosting account ✅            │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 File Structure

```
public/
├── api/
│   ├── config.php              # API configuration (credentials)
│   ├── send-email.php          # Send emails via Resend
│   ├── booking-confirmation.php # Send booking confirmation emails
│   ├── logs/                   # API logs (auto-created)
│   └── paypal/
│       ├── auth.php            # PayPal authentication
│       ├── create-order.php    # Create PayPal order
│       └── capture-order.php   # Capture PayPal payment
├── .htaccess                   # Apache configuration
└── [static files after build]
```

---

## 🔧 Step 1: Configure PHP Backend

### Update API Credentials

Edit `public/api/config.php` and update:

```php
// PayPal Mode: 'sandbox' for testing, 'live' for production
define('PAYPAL_MODE', 'live');  // Change to 'live' when ready

// PayPal Credentials (get from PayPal Developer Dashboard)
define('PAYPAL_CLIENT_ID', 'YOUR_LIVE_CLIENT_ID');
define('PAYPAL_CLIENT_SECRET', 'YOUR_LIVE_CLIENT_SECRET');

// Resend Email API
define('RESEND_API_KEY', 'YOUR_RESEND_API_KEY');

// Your domain
define('SITE_URL', 'https://yourdomain.com');
```

---

## 🔧 Step 2: Build Static Export

```bash
# Make sure you're on the php/bhura-travel branch
git checkout php/bhura-travel

# Install dependencies
npm install

# Build static export
npm run build

# This creates an 'out' folder with all static files
```

---

## 🔧 Step 3: Upload to Hostinger

### Option A: Via File Manager

1. Login to **Hostinger hPanel**
2. Go to **Files** → **File Manager**
3. Navigate to `public_html/` folder
4. Delete existing files (backup first!)
5. Upload everything from the `out/` folder
6. Make sure to upload the `api/` folder with PHP files

### Option B: Via FTP

1. Get FTP credentials from Hostinger hPanel
2. Connect via FileZilla or similar
3. Upload contents of `out/` folder to `public_html/`

### Option C: Via SSH + Git

```bash
# SSH into your hosting
ssh username@yourdomain.com

# Navigate to public_html
cd public_html

# Clone or pull your repo
git clone https://github.com/yourusername/bhura-travel.git .
git checkout php/bhura-travel

# Install and build
npm install
npm run build

# Move built files to root
cp -r out/* .
```

---

## 🔧 Step 4: Set File Permissions

After uploading, set proper permissions:

```bash
# PHP files should be 644
chmod 644 api/*.php
chmod 644 api/paypal/*.php

# Config should be more restricted
chmod 600 api/config.php

# Logs directory needs write permission
chmod 755 api/logs/
```

Or via Hostinger File Manager:
- Right-click file → Change Permissions

---

## 🔧 Step 5: Test Your Deployment

1. **Open your website**: `https://yourdomain.com`
2. **Test homepage**: Should load with Bhurar branding
3. **Test flight search**: Search form should work
4. **Test PayPal**: Complete a sandbox payment
5. **Test email**: Check if confirmation email arrives

### Troubleshooting URLs

```
API Test URLs:
- https://yourdomain.com/api/paypal/create-order.php
- Should return JSON error if accessed directly (that's correct!)

Static Pages:
- https://yourdomain.com/
- https://yourdomain.com/flights/search/
- https://yourdomain.com/flights/booking/
```

---

## 🔒 Security Checklist

- [ ] Changed PayPal to `live` mode with real credentials
- [ ] Updated `SITE_URL` in config.php
- [ ] Set `chmod 600` on config.php
- [ ] Enabled HTTPS (SSL certificate)
- [ ] Uncommented HTTPS redirect in .htaccess
- [ ] Tested all payment flows

---

## 📊 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/paypal/create-order.php` | POST | Create PayPal order |
| `/api/paypal/capture-order.php` | POST | Capture payment |
| `/api/send-email.php` | POST | Send custom email |
| `/api/booking-confirmation.php` | POST | Send booking confirmation |

### Example API Call

```javascript
// Create PayPal Order
const response = await fetch('/api/paypal/create-order.php', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    amount: 299.99,
    currency: 'USD',
    description: 'Flight Booking - DEL to BOM'
  })
});

const data = await response.json();
console.log(data.orderId);
```

---

## 🐛 Troubleshooting

### 500 Internal Server Error
- Check PHP error logs in Hostinger hPanel
- Verify config.php syntax is correct
- Ensure cURL extension is enabled

### PayPal Not Working
- Check PayPal credentials are correct
- Verify mode matches credentials (sandbox/live)
- Check API logs in `/api/logs/api.log`

### Emails Not Sending
- Verify Resend API key is correct
- Check if domain is verified in Resend
- Try with default Resend email first

### Pages Not Loading
- Ensure .htaccess is uploaded
- Check mod_rewrite is enabled
- Verify index.html exists

---

## 📝 Maintenance

### View API Logs
```bash
cat public_html/api/logs/api.log
```

### Clear Logs
```bash
> public_html/api/logs/api.log
```

### Update Code
```bash
git pull origin php/bhura-travel
npm run build
cp -r out/* public_html/
```

---

## ⚡ Performance Tips

1. **Enable Gzip** (already in .htaccess)
2. **Enable caching** (already configured)
3. **Use Hostinger CDN** if available
4. **Optimize images** before upload

---

<div align="center">
  <p>Built with ❤️ for Bhurar Travel</p>
  <p>Branch: <code>php/bhura-travel</code></p>
</div>
