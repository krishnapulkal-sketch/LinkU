# LinkU — Alumni Network Platform

> Zero-config database. No cloud. No DNS. No Atlas. Just run and go.

---

## 🚀 Start in 60 seconds

```bash
# 1. Install everything
npm install

# 2. Set up database (SQLite — just a file, no internet needed)
npx prisma generate
npx prisma db push

# 3. Run
npm run dev
```

Open → **http://localhost:3000**

That's it. The database file `prisma/linku.db` is created automatically on your machine.

---

## 🗄️ Why SQLite? (Why not MongoDB/Neon?)

| Problem with MongoDB Atlas / Neon | SQLite Solution |
|---|---|
| `querySrv ECONNREFUSED` DNS errors | No network needed — file on disk |
| IP whitelist issues | No IP, no cloud, no account needed |
| Cluster paused / cold start | Always instant, always on |
| Connection pool limits | Single file, zero config |
| Needs internet to work | Works 100% offline |

SQLite is used in production by companies like Notion and Turso. It is **more than enough** for a college project or portfolio.

---

## 📁 Structure

```
linku/
├── app/
│   ├── page.jsx              # Landing page
│   ├── auth/login/           # Sign in
│   ├── auth/register/        # Sign up (2-step)
│   ├── dashboard/            # Dashboard + analytics
│   ├── directory/            # Browse alumni
│   ├── messages/             # Real-time chat
│   ├── network/              # Connections
│   ├── sessions/             # Mentorship sessions
│   ├── profile/              # Your profile
│   └── api/                  # All API routes
├── components/layout/Navbar.jsx
├── lib/db.js                 # Prisma client (one import, works everywhere)
├── prisma/
│   ├── schema.prisma         # All tables defined here
│   └── linku.db              # Your database (auto-created by db push)
└── .env.local                # DATABASE_URL=file:./linku.db
```

---

## 🔧 Useful commands

```bash
npx prisma studio          # Visual database browser (like MongoDB Compass)
npx prisma db push         # Apply schema changes
npx prisma db seed         # Add test data (if seed file exists)
```

---

## 🚀 Deploy to Vercel (when ready)

Switch to PostgreSQL (free on Supabase or Neon):
1. Create free DB at [supabase.com](https://supabase.com)
2. Change `.env.local`: `DATABASE_URL="postgresql://..."`
3. Change `schema.prisma` provider: `provider = "postgresql"`
4. Run `npx prisma db push`

Prisma works with SQLite locally → PostgreSQL in production. Zero code changes.

---

Built with Next.js 14 · SQLite (Prisma) · NextAuth · Framer Motion · Tailwind CSS · Recharts
