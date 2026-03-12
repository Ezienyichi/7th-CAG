# 🎨 Change Art Gallery (CAG)

A multi-sided marketplace connecting artists, charities, and buyers around the UN's 17 Sustainable Development Goals, with Stripe Connect for automatic charity payouts and Certificate of Authenticity generation.

## Project Structure

```
cag-project/
├── frontend/                      # React (Vite) → Netlify
│   ├── src/
│   │   ├── ChangeArtGallery.jsx   # Full app (11 pages, mobile responsive)
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── netlify.toml
│   └── package.json
│
├── backend/                       # Express + Prisma → Render
│   ├── src/
│   │   ├── index.js
│   │   ├── middleware/auth.js
│   │   └── routes/ (auth, artworks, orders, charities, sdgs, users, stripe)
│   ├── prisma/schema.prisma
│   ├── render.yaml
│   └── package.json
└── .gitignore
```

## Features

- 11 Pages: Home, Shop, Artwork Detail, Artists, Artist Profile, Charities, SDGs, Guide, Cart, Checkout, Dashboard
- Fully mobile responsive (360px to 1280px+) with hamburger nav
- Light/Dark theme toggle
- SDG integration on every artwork
- Stripe Connect payment split (Artist + Charity + Platform)
- Certificate of Authenticity on purchase
- JWT auth with role-based access (Buyer/Artist/Charity/Admin)
- Wishlist, cart, and full checkout flow

---

## DEPLOYMENT GUIDE

### Step 1: Push to GitHub

```bash
cd cag-project
git init
git add .
git commit -m "Initial commit: CAG full-stack app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/change-art-gallery.git
git push -u origin main
```

### Step 2: Deploy Backend to Render

**2a. Create PostgreSQL Database:**
1. Go to render.com → New → PostgreSQL
2. Name: `cag-db`, Database: `cag_db`, Plan: Free
3. Copy the Internal Database URL

**2b. Create Web Service:**
1. New → Web Service → Connect GitHub repo
2. Root Directory: `backend`
3. Build Command: `npm install && npx prisma generate && npx prisma db push`
4. Start Command: `npm start`

**2c. Environment Variables (Render):**
```
DATABASE_URL = <Render PostgreSQL Internal URL>
JWT_SECRET = <random 64-char string>
STRIPE_SECRET_KEY = sk_test_...
STRIPE_WEBHOOK_SECRET = whsec_...
FRONTEND_URL = https://your-site.netlify.app
PORT = 4000
```

**2d. Stripe Webhook:**
1. Stripe Dashboard → Webhooks → Add endpoint
2. URL: `https://your-app.onrender.com/api/webhooks/stripe`
3. Events: `checkout.session.completed`, `account.updated`

### Step 3: Deploy Frontend to Netlify

**3a. Connect:**
1. netlify.com → Add new site → Import from Git
2. Base directory: `frontend`
3. Build command: `npm run build`
4. Publish directory: `frontend/dist`

**3b. Environment Variables (Netlify):**
```
VITE_API_URL = https://your-app.onrender.com/api
VITE_STRIPE_PUBLISHABLE_KEY = pk_test_...
```

**3c. Trigger redeploy** after adding env vars.

### Step 4: Connect Frontend to Backend

Update `FRONTEND_URL` on Render to your Netlify URL. In the React app, use:

```javascript
const API = import.meta.env.VITE_API_URL || '/api';
const res = await fetch(`${API}/artworks`);
```

---

## Local Development

```bash
# Terminal 1: Backend
cd backend && cp .env.example .env
# Edit .env with your PostgreSQL URL
npm install && npx prisma generate && npx prisma db push && npm run dev

# Terminal 2: Frontend
cd frontend && cp .env.example .env
npm install && npm run dev
```

Frontend: http://localhost:3000 | Backend: http://localhost:4000

## Tech Stack

Frontend: React 18, Vite, CSS Variables, Mobile-first design
Backend: Express.js, Prisma ORM, PostgreSQL, JWT, Stripe Connect
Hosting: Netlify (frontend) + Render (backend + database)
