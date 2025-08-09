# School of Dropouts - Deployment Guide

This guide covers how to deploy your School of Dropouts compliance consulting website to production.

## 🚀 Quick Deployment Options

### Option 1: Vercel (Recommended for Next.js)
**Best for:** Easy deployment, automatic scaling, built-in CDN

```bash
# 1. Install Vercel CLI
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy
vercel

# 4. Set up custom domain
vercel domains add schoolofdropouts.com
```

### Option 2: Netlify
**Best for:** Static sites, easy setup, good free tier

```bash
# 1. Install Netlify CLI
npm install -g netlify-cli

# 2. Login to Netlify
netlify login

# 3. Build and deploy
npm run build
netlify deploy --prod --dir=.next
```

### Option 3: Railway
**Best for:** Full-stack apps with database

```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Login to Railway
railway login

# 3. Initialize and deploy
railway init
railway up
```

## 📋 Pre-Deployment Checklist

### 1. Environment Variables Setup
Create a `.env.production` file with these required variables:

```bash
# Database
DATABASE_URL="your_production_database_url"

# Authentication
NEXTAUTH_SECRET="your_secure_random_string"
NEXTAUTH_URL="https://schoolofdropouts.com"

# Payment Processing
STRIPE_PUBLISHABLE_KEY="pk_live_..."
STRIPE_SECRET_KEY="sk_live_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Mobile Money (Botswana)
ORANGE_MONEY_API_KEY="your_orange_money_key"
ORANGE_MONEY_MERCHANT_ID="your_merchant_id"
MYZAKA_API_KEY="your_myzaka_key"
MYZAKA_MERCHANT_ID="your_myzaka_merchant_id"
SMEGA_API_KEY="your_smega_key"
SMEGA_MERCHANT_ID="your_smega_merchant_id"

# Email Service
EMAIL_API_KEY="your_email_service_key"
EMAIL_FROM="hello@schoolofdropouts.com"

# Analytics (Optional)
GA_MEASUREMENT_ID="G-XXXXXXXXXX"
```

### 2. Domain Setup
1. **Purchase Domain**: Buy `schoolofdropouts.com` from a registrar
2. **DNS Configuration**: Point your domain to your hosting provider
3. **SSL Certificate**: Most platforms provide free SSL automatically

### 3. Database Setup
Choose one of these database options:

#### Option A: Supabase (Recommended)
```bash
# 1. Create account at supabase.com
# 2. Create new project
# 3. Get connection string from Settings > Database
# 4. Run database migrations
```

#### Option B: PlanetScale
```bash
# 1. Create account at planetscale.com
# 2. Create database
# 3. Get connection string
# 4. Set up schema
```

#### Option C: Railway PostgreSQL
```bash
# Railway automatically provisions database
railway add postgresql
```

## 🔧 Detailed Deployment Steps

### Step 1: Prepare Your Code

```bash
# 1. Ensure all dependencies are installed
npm install

# 2. Run tests (fix any issues)
npm run test

# 3. Build the project locally to check for errors
npm run build

# 4. Commit all changes
git add .
git commit -m "Ready for production deployment"
git push origin main
```

### Step 2: Set Up Production Database

```sql
-- Run this SQL to set up your production database
-- (Use the schema.sql file in lib/database/)

CREATE TABLE clients (
  id VARCHAR(255) PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255),
  business_name VARCHAR(255),
  business_type VARCHAR(255),
  phone VARCHAR(50),
  contact_preference ENUM('email', 'phone', 'whatsapp') DEFAULT 'email',
  compliance_needs JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE services (
  id VARCHAR(255) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category ENUM('start', 'scale', 'resources') NOT NULL,
  service_type VARCHAR(100),
  base_price DECIMAL(10,2),
  currency VARCHAR(3) DEFAULT 'BWP',
  billing_type ENUM('one-time', 'monthly', 'custom') DEFAULT 'one-time',
  features JSON,
  deliverables JSON,
  timeline VARCHAR(255),
  requirements JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE service_purchases (
  id VARCHAR(255) PRIMARY KEY,
  client_id VARCHAR(255),
  service_id VARCHAR(255),
  payment_id VARCHAR(255),
  payment_method ENUM('visa', 'orange_money', 'myzaka', 'smega'),
  amount DECIMAL(10,2),
  currency VARCHAR(3),
  status ENUM('pending', 'paid', 'in-progress', 'completed') DEFAULT 'pending',
  purchase_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completion_date TIMESTAMP NULL,
  deliverables JSON,
  FOREIGN KEY (client_id) REFERENCES clients(id),
  FOREIGN KEY (service_id) REFERENCES services(id)
);
```

### Step 3: Deploy to Vercel (Recommended)

```bash
# 1. Connect your GitHub repository to Vercel
# Go to vercel.com → Import Git Repository

# 2. Configure build settings:
# Build Command: npm run build
# Output Directory: .next
# Install Command: npm install

# 3. Add environment variables in Vercel dashboard
# Go to Project Settings → Environment Variables

# 4. Deploy
# Vercel will automatically deploy on every push to main branch
```

### Step 4: Set Up Payment Processing

#### Stripe Setup:
1. Create Stripe account at stripe.com
2. Get API keys from Dashboard → Developers → API keys
3. Set up webhooks at Dashboard → Developers → Webhooks
4. Add webhook endpoint: `https://schoolofdropouts.com/api/payments/webhook`

#### Mobile Money Setup (Botswana):
1. **Orange Money**: Contact Orange Botswana for merchant account
2. **MyZaka**: Apply through First National Bank Botswana
3. **Smega**: Contact Smega for API access

### Step 5: Configure Email Service

#### Option A: Resend (Recommended)
```bash
# 1. Create account at resend.com
# 2. Verify your domain
# 3. Get API key
# 4. Add to environment variables
```

#### Option B: SendGrid
```bash
# 1. Create account at sendgrid.com
# 2. Create API key
# 3. Set up sender authentication
```

### Step 6: Set Up Monitoring

#### Error Tracking (Sentry):
```bash
# 1. Create account at sentry.io
# 2. Create new project
# 3. Install Sentry SDK
npm install @sentry/nextjs

# 4. Configure in next.config.js
```

#### Analytics (Google Analytics):
```bash
# 1. Create GA4 property
# 2. Get Measurement ID
# 3. Add to environment variables
```

## 🔒 Security Configuration

### 1. SSL/TLS Certificate
- Most hosting platforms provide free SSL certificates
- Ensure HTTPS is enforced in production

### 2. Environment Variables Security
```bash
# Never commit these to version control
echo ".env*" >> .gitignore
echo "!.env.example" >> .gitignore
```

### 3. Security Headers
The middleware.ts file already includes security headers:
- Content Security Policy
- HSTS
- X-Frame-Options
- X-Content-Type-Options

## 📊 Post-Deployment Steps

### 1. Test Everything
```bash
# Test all critical paths:
# - Homepage loads
# - Service pages work
# - Contact forms submit
# - Payment processing works
# - Mobile responsiveness
```

### 2. Set Up Monitoring
- **Uptime Monitoring**: Use UptimeRobot or similar
- **Performance Monitoring**: Use Vercel Analytics or Google PageSpeed
- **Error Tracking**: Monitor Sentry for errors

### 3. SEO Setup
```bash
# 1. Submit sitemap to Google Search Console
# 2. Set up Google My Business
# 3. Configure social media meta tags
# 4. Test with Google's Rich Results Test
```

## 🚨 Troubleshooting Common Issues

### Build Failures
```bash
# Check for TypeScript errors
npm run type-check

# Check for linting issues
npm run lint

# Clear Next.js cache
rm -rf .next
npm run build
```

### Database Connection Issues
```bash
# Test database connection
# Check environment variables
# Verify database URL format
# Ensure database is accessible from hosting platform
```

### Payment Issues
```bash
# Verify Stripe webhook endpoints
# Check API keys are correct
# Test in Stripe's test mode first
# Verify mobile money provider configurations
```

## 📞 Support Contacts

### Technical Support:
- **Vercel**: support@vercel.com
- **Stripe**: support@stripe.com
- **Database Issues**: Check your database provider's support

### Botswana-Specific:
- **Orange Money**: Contact Orange Botswana business support
- **Banking**: Contact local banks for merchant accounts
- **Domain Registration**: Use local registrars for .bw domains

## 🎯 Performance Optimization

### After Deployment:
1. **Monitor Core Web Vitals** using Google PageSpeed Insights
2. **Optimize Images** - ensure all images are compressed
3. **Enable Caching** - configure CDN caching rules
4. **Monitor Database Performance** - optimize slow queries
5. **Set Up Alerts** - get notified of downtime or errors

---

## Quick Start Commands

```bash
# For immediate deployment to Vercel:
npx vercel

# For Railway deployment:
npx @railway/cli deploy

# For Netlify deployment:
npx netlify deploy --prod
```

Choose the platform that best fits your needs and budget. Vercel is recommended for Next.js applications due to its seamless integration and performance optimizations.