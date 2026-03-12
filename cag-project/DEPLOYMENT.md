# DEPLOYMENT GUIDE — Change Art Gallery

## Prerequisites
- GitHub account
- Netlify account (free)
- Render account (free)  
- Stripe account (test mode)
- Node.js 18+ locally

---

## STEP 1: Push to GitHub

```bash
cd cag-project
git init
git add .
git commit -m "Initial commit - CAG full stack"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/change-art-gallery.git
git push -u origin main
```

---

## STEP 2: Deploy Backend on Render

### 2a. Create PostgreSQL Database
1. render.com → Dashboard → New → PostgreSQL
2. Name: `cag-db`, Database: `cag_db`, Plan: Free
3. Click Create Database
4. Copy the **Internal Database URL**

### 2b. Create Web Service
1. New → Web Service → Connect GitHub repo
2. Configure:
   - Name: `cag-backend`
   - Root Directory: `backend`
   - Runtime: Node
   - Build Command: `npm install && npx prisma generate && npx prisma migrate deploy`
   - Start Command: `node src/server.js`
   - Plan: Free
3. Environment Variables:

| Key | Value |
|-----|-------|
| DATABASE_URL | (Internal Database URL from 2a) |
| NODE_ENV | production |
| JWT_SECRET | (run: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`) |
| JWT_EXPIRES_IN | 7d |
| STRIPE_SECRET_KEY | sk_test_... (from Stripe Dashboard) |
| STRIPE_WEBHOOK_SECRET | (set after step 2c) |
| FRONTEND_URL | https://YOUR-SITE.netlify.app (update after step 3) |
| CORS_ORIGINS | https://YOUR-SITE.netlify.app (update after step 3) |
| PORT | 5000 |

4. Deploy. Note your URL: `https://cag-backend.onrender.com`

### 2c. Stripe Webhook
1. Stripe Dashboard → Developers → Webhooks → Add Endpoint
2. URL: `https://cag-backend.onrender.com/api/stripe/webhook`
3. Events: `checkout.session.completed`
4. Copy Signing Secret → update STRIPE_WEBHOOK_SECRET on Render

### 2d. Seed Database
```bash
cd backend
cp .env.example .env
# Set DATABASE_URL to EXTERNAL URL from Render
npm install
npx prisma migrate deploy
npm run seed
```

---

## STEP 3: Deploy Frontend on Netlify

### 3a. Update API Proxy
Edit `frontend/netlify.toml` — replace the redirect URL:
```toml
[[redirects]]
  from = "/api/*"
  to = "https://cag-backend.onrender.com/api/:splat"
  status = 200
  force = true
```
Push the change.

### 3b. Deploy
1. netlify.com → Add new site → Import from Git → GitHub
2. Select your repo
3. Configure:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
4. Environment variable: `VITE_API_URL` = `https://cag-backend.onrender.com/api`
5. Deploy

### 3c. Update Backend CORS
Once Netlify gives you your URL:
1. Render → cag-backend → Environment
2. Update FRONTEND_URL and CORS_ORIGINS with your Netlify URL
3. Auto-redeploys

---

## STEP 4: Stripe Connect (Artist/Charity Payouts)
1. Stripe Dashboard → Settings → Connect → Enable Express accounts
2. Set platform name: "Change Art Gallery"
3. The /api/stripe/connect/onboard endpoint handles onboarding

---

## Notes
- Render free tier cold starts: ~30-60s on first request after inactivity
- Render free PostgreSQL expires after 90 days — backup or upgrade
- Test card: 4242 4242 4242 4242, any future date, any CVC
- Both Netlify and Render support custom domains on free tier
