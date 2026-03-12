# Change Art Gallery (CAG)

A multi-sided marketplace connecting artists, charities, and buyers around the UN's 17 Sustainable Development Goals. Artists sell their work, a percentage goes automatically to partner charities via Stripe Connect, and buyers receive a Certificate of Authenticity on purchase.

## Architecture

Frontend (Netlify / React+Vite) --API--> Backend (Render / Express+Prisma) ---> PostgreSQL (Render)

## Quick Start (Local)

```bash
# Backend
cd backend && cp .env.example .env  # edit with your DB URL
npm install && npx prisma migrate dev && npm run seed && npm run dev

# Frontend (new terminal)
cd frontend && npm install && npm run dev
```

## Deployment — see DEPLOYMENT.md for full step-by-step guide

## Demo Accounts (after seeding)

| Role    | Email                        | Password       |
|---------|------------------------------|----------------|
| Admin   | admin@changeartgallery.com   | admin123456    |
| Artist  | amara@demo.com               | artist123456   |
| Charity | wateraid@demo.com            | charity123456  |
| Buyer   | buyer@demo.com               | buyer123456    |
