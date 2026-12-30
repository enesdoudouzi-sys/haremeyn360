# ZAYORA

**Culture · History · Travel**

ZAYORA is a culture, history, and travel discovery platform. Its initial focus is on five regions: Andalusia, Bosnia and Herzegovina, Mecca and Medina, Jerusalem (Kudüs), and Bukhara/Uzbekistan. The platform is designed to expand to further countries and cultural regions.

## Product direction

- Discover historical places, architecture, traditions, and cultural heritage.
- Learn historical and religious context through editorially reviewed content.
- Build toward photo-assisted place discovery and multilingual audio guides.
- Connect travellers with verified local guides and tour operators.
- Add flight and hotel search through established external providers.
- Provide user accounts, saved places, and personal trip planning.

The current repository is an early product foundation. The destination overview and existing learning content are starter experiences. Photo recognition, audio guides, supplier onboarding, live inventory, flight/hotel search, payments, and booking workflows are not yet implemented.

## Technology

- Next.js App Router, React, and TypeScript
- PostgreSQL and Prisma ORM
- Zod request validation
- Responsive application shell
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
- `GET /api/learning-modules`
- `GET /api/duas`
- `GET /api/history`

Check route implementations and environment configuration before enabling production writes or public booking flows.

## Development principles

- Keep historical facts, religious traditions, and interpretations clearly distinguished.
- Add references and editorial review to public history and religion content.
- Verify guide and tour-provider identities before allowing paid listings.
- Use established flight, hotel, and payment partners rather than building inventory systems from scratch.
- Treat bookings, cancellations, refunds, and customer support as first-class workflows.
- Do not store secrets in source control; use deployment environment variables.

## Deployment

The application is built for deployment on Vercel. Configure the project with the Next.js preset, install command `npm install`, and build command `npm run build`. Set `DATABASE_URL` and `NEXT_PUBLIC_APP_URL` in the deployment environment. Do not assume a production deployment is live until a successful deployment is confirmed.

## Content quality

Starter content is introductory and should not be treated as a comprehensive scholarly reference. Expand it with reliable primary and academic sources and review by qualified subject-matter editors before public educational use.