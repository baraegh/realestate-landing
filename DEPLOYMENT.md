# 🚀 Deployment Guide - LuxeRealty Real Estate Landing

This guide covers all deployment options for the Premium Real Estate Landing Page.

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Setup](#local-setup)
3. [Production Build](#production-build)
4. [Deployment Platforms](#deployment-platforms)
5. [Environment Variables](#environment-variables)
6. [Performance & SEO](#performance--seo)
7. [Analytics & Monitoring](#analytics--monitoring)

## Prerequisites

- Node.js 16+ installed
- npm 8+ or yarn
- Git (for version control)
- Account on preferred hosting platform

## Local Setup

```bash
# Clone repository
git clone <your-repo-url>
cd realestate-landing

# Install dependencies
npm install

# Create environment file
cp .env.example .env.local

# Start development server
npm start
```

The app will be available at `http://localhost:3000`

## Production Build

### Create Optimized Build

```bash
npm run build
```

This will:
- Minify JavaScript and CSS
- Optimize images
- Create a `build/` folder with production files
- Generate sourcemaps for debugging

### Test Production Build Locally

```bash
npm install -g serve
serve -s build
```

Visit `http://localhost:3000` to test production build.

## Deployment Platforms

### 1. Vercel (Recommended)

**Why Vercel:**
- Zero configuration needed
- Automatic Git deployments
- Free tier with excellent performance
- Built-in SSL/HTTPS
- Serverless functions support

**Deploy:**

```bash
npm install -g vercel
vercel
```

Or via web at [vercel.com](https://vercel.com):
1. New Project
2. Connect GitHub repository
3. Select repository
4. Vercel auto-detects React
5. Deploy

Add environment variables in Vercel dashboard.

### 2. Netlify

**Why Netlify:**
- Simple Git integration
- Free tier
- Built-in CI/CD
- Form submissions support
- Analytics included

**Deploy:**

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

Or via [netlify.com](https://netlify.com):
1. New site from Git
2. Connect GitHub
3. Build command: `npm run build`
4. Publish directory: `build`
5. Deploy

### 3. AWS Amplify

**Why AWS Amplify:**
- Scalable
- Integrated with AWS services
- Custom domain support
- Hosting + Backend in one platform

**Setup:**

```bash
npm install -g @aws-amplify/cli
amplify configure
amplify init
amplify hosting add
amplify publish
```

### 4. GitHub Pages

**Why GitHub Pages:**
- Free hosting
- Integrated with GitHub
- No external accounts needed

**Setup:**

1. Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/realestate-landing",
  "devDependencies": {
    "gh-pages": "^5.0.0"
  }
}
```

2. Add scripts:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

3. Deploy:
```bash
npm run deploy
```

### 5. AWS S3 + CloudFront

**Why S3 + CloudFront:**
- Lowest cost
- Global CDN
- Scalable
- Enterprise-grade

**Setup:**

```bash
# Configure AWS CLI
aws configure

# Create S3 bucket
aws s3 mb s3://luxerealty-landing

# Build and deploy
npm run build
aws s3 sync build/ s3://luxerealty-landing/

# Create CloudFront distribution
# (Use AWS console or CLI)

# Invalidate cache after updates
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

### 6. Docker + Kubernetes

**Dockerfile:**
```dockerfile
# Build stage
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=builder /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

**Build and deploy:**
```bash
# Build image
docker build -t luxerealty-landing:latest .

# Push to registry
docker push your-registry/luxerealty-landing:latest

# Deploy to Kubernetes
kubectl apply -f deployment.yaml
```

## Environment Variables

**`.env.production`:**
```env
REACT_APP_NAME=LuxeRealty
REACT_APP_DESCRIPTION=Premium Real Estate & Property Management Services
REACT_APP_CONTACT_EMAIL=info@luxerealty.com
REACT_APP_PHONE=+1-555-0123
```

### Platform Setup

- **Vercel**: Dashboard → Settings → Environment Variables
- **Netlify**: Site settings → Build & deploy → Environment
- **AWS Amplify**: App settings → Environment variables
- **GitHub Pages**: Repository Secrets (for Actions)
- **AWS S3**: Use CloudFormation parameters

## Performance & SEO

### 1. SEO Optimization

Add to `public/index.html`:

```html
<meta name="description" content="Premium Real Estate & Property Management Services">
<meta name="keywords" content="luxury homes, real estate, property management">
<meta property="og:title" content="LuxeRealty - Premium Properties">
<meta property="og:description" content="Discover luxury homes and investment properties">
<meta property="og:image" content="https://yourdomain.com/og-image.jpg">
```

### 2. Image Optimization

Images in `src/images/` are already optimized. For further optimization:

```bash
npm install imagemin imagemin-mozjpeg imagemin-pngquant --save-dev
```

Then create script in `package.json`:
```json
{
  "scripts": {
    "optimize-images": "imagemin src/images/* --out-dir=src/images"
  }
}
```

### 3. Sitemap & Robots

Create `public/robots.txt`:
```
User-agent: *
Allow: /
Disallow: /private/

Sitemap: https://yourdomain.com/sitemap.xml
```

Create `public/sitemap.xml`:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2026-04-19</lastmod>
    <priority>1.0</priority>
  </url>
</urlset>
```

### 4. Performance Metrics

**Target Metrics:**
- Lighthouse Score: > 90
- Core Web Vitals: All green
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

Check at [PageSpeed Insights](https://pagespeed.web.dev/)

### 5. Code Splitting & Lazy Loading

```javascript
const PropertyDetails = React.lazy(() => 
  import('./components/PropertyDetails')
);

<Suspense fallback={<Loading />}>
  <PropertyDetails />
</Suspense>
```

## Analytics & Monitoring

### Google Analytics

1. Create property: [google.com/analytics](https://google.com/analytics)
2. Add to `public/index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Error Tracking

Use [Sentry](https://sentry.io):

```bash
npm install @sentry/react @sentry/tracing
```

Initialize in `index.js`:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  environment: "production",
});
```

### Uptime Monitoring

Use [UptimeRobot](https://uptimerobot.com):
- Monitor site availability 24/7
- Get alerts on downtime
- Track response times
- Monthly uptime reports

## SSL/HTTPS

All recommended platforms provide automatic SSL:

✅ **Vercel** - Automatic  
✅ **Netlify** - Automatic  
✅ **AWS Amplify** - Automatic  
✅ **GitHub Pages** - Automatic  
✅ **S3 + CloudFront** - AWS Certificate Manager  
✅ **Docker** - Use nginx reverse proxy

## Domain Setup

### Vercel/Netlify/GitHub Pages

1. Register domain (GoDaddy, Namecheap, Route 53)
2. Add CNAME records:
   - **Vercel**: Add DNS record from Vercel dashboard
   - **Netlify**: Add domain in Site settings
   - **GitHub Pages**: Add to CNAME file in repository

### AWS Route 53

```bash
aws route53 change-resource-record-sets \
  --hosted-zone-id YOUR_ZONE_ID \
  --change-batch file://changes.json
```

## Rollback Procedure

### Vercel
```bash
vercel deployments          # List all deployments
vercel rollback            # Rollback to previous
```

### Netlify
Dashboard → Deploys → Select previous → "Publish deploy"

### GitHub Pages
```bash
git log --oneline          # Find commit
git revert COMMIT_HASH
git push origin main
```

### AWS S3
```bash
aws s3 sync s3://luxerealty-landing/backup build/
aws s3 sync build/ s3://luxerealty-landing/
```

## Continuous Integration

**GitHub Actions (`.github/workflows/deploy.yml`):**
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm run build
      - run: npm run test
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## Troubleshooting

### Build Fails

```bash
# Clear everything and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 404 Errors on Page Refresh

Add to `netlify.toml`:
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Slow Performance

- Verify images are optimized (< 100KB each)
- Enable gzip compression
- Use CDN (automatic on most platforms)
- Analyze bundle: `npm run build -- --analyze`

### Environment Variables Not Loading

- Verify `.env.production` has `REACT_APP_` prefix
- Rebuild after changes: `npm run build`
- Check platform dashboard for correct values

### SSL Certificate Issues

- Most platforms handle SSL automatically
- For custom domains, wait 24-48 hours for propagation
- Use [SSL Checker](https://www.sslshopper.com/ssl-checker.html)

## Security Checklist

- ✅ HTTPS enabled (automatic on all platforms)
- ✅ No API keys or secrets in code
- ✅ Environment variables secure (never in git)
- ✅ Dependencies up-to-date: `npm audit`
- ✅ Security headers configured
- ✅ CORS properly set up
- ✅ Input validation on forms

## Maintenance Schedule

### Daily
- Monitor uptime
- Check error logs

### Weekly
- Review analytics
- Check security alerts

### Monthly
- Update dependencies: `npm update`
- Security audit: `npm audit fix`
- Performance review

### Quarterly
- Major version updates
- Full security review
- Backup configuration

## Support Resources

- [React Documentation](https://react.dev)
- [Create React App Docs](https://create-react-app.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- Vercel/Netlify/AWS documentation

---

**Last Updated**: April 2026  
**Status**: Production Ready ✅  
**Next Review**: July 2026
