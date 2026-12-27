# HAREMEYN 360°

HAREMEYN 360° is a Turkish-language learning platform for the Kaaba, Mecca, Medina, Hajj/Umrah preparation, and the history of the Haramain.

## Technology
- Next.js 15 App Router + React 19 + TypeScript
- PostgreSQL + Prisma ORM
- Zod request validation
- Responsive application shell and searchable learning catalogue
- GitHub Actions validation workflow

## Local development

```bash
npm install
cp .env.example .env
# Set DATABASE_URL if you want to use PostgreSQL
npm run db:generate
npm run dev
```

Open http://localhost:3000.

## Backend and database

The Prisma schema is in `prisma/schema.prisma`. It includes users and roles, courses, lessons, learning progress, bookmarks, duas, and historical events.

After configuring a PostgreSQL connection:

```bash
npm run db:push
npm run db:seed
```

Read-only API endpoints:
- `GET /api/health`
- `GET /api/learning-modules` (optional `?category=TARİH`)
- `GET /api/duas`
- `GET /api/history`

Without DATABASE_URL, catalogue APIs return the bundled starter content. User authentication, protected write endpoints, admin CMS, and persistent user progress are not yet enabled; do not expose database write operations until authentication and authorization are configured.

## Deploy to Vercel

1. Sign in to Vercel using GitHub and import `enesdoudouzi-sys/haremeyn360`.
2. Framework preset: **Next.js**; Root Directory: `./`.
3. Build command: `npm run build`; Install command: `npm install`.
4. Add `DATABASE_URL` in Vercel Project → Settings → Environment Variables after creating a PostgreSQL database (Neon, Supabase, or another managed PostgreSQL provider).
5. Deploy. Then run the database schema and seed commands from a secure local environment or configured deployment job.
6. Every push to `main` can trigger an automatic deployment.

No secrets belong in GitHub source files. Use Vercel environment variables for production credentials.

## Content quality note

This is an evolving product foundation. The included historical and religious content is introductory starter material, not a comprehensive scholarly reference. Before public educational use, expand it with cited primary/academic sources and qualified editorial review.
