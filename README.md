# FORGE Fitness — Gym Booking Demo

A polished **UI demo** for a gym booking platform, built to pitch the Upwork project.
Frontend only (mock data) — the production build adds a **NestJS** API + PostgreSQL.

## Stack
- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS** for styling
- Mock data in `lib/data.ts` (swapped for the NestJS API in production)

## Pages
| Route        | What it shows                                                   |
|--------------|------------------------------------------------------------------|
| `/`          | Marketing landing page + live class booking demo                |
| `/classes`   | Full timetable with category/day filters and booking modal      |
| `/dashboard` | Member dashboard — upcoming bookings, stats, streaks            |
| `/admin`     | Staff portal — manage classes, capacity, fill rates, KPIs       |
| `/login`     | Login / sign-up UI (with Google option)                          |

## Run locally
```bash
cd gym
npm install
npm run dev
# open http://localhost:3000
```

## Deploy (for the pitch)
Push to GitHub and import into **Vercel** — zero config. You'll get a public URL
to share with the client.

## What's next (production scope)
- NestJS API: auth (JWT), classes, bookings, waitlists, capacity locking
- PostgreSQL + Prisma/TypeORM
- Stripe memberships & class payments
- Email/calendar reminders
- Role-based access (member / staff / admin)
