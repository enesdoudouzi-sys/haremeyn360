# HAREMEYN 360°

HAREMEYN 360° is a Turkish-language learning platform for the Kaaba, Mecca, Medina, Hajj/Umrah preparation, and the history of the Haramain.

## Technology
- Next.js 15 App Router + React 19 + TypeScript
- PostgreSQL + Prisma ORM
- Zod request validation
- Password hashing with bcrypt
- Opaque, database-backed sessions in HTTP-only cookies
- Role-based authorization (USER, EDITOR, ADMIN)
- GitHub Actions validation workflow with PostgreSQL

## Local development

```bash
npm install
cp .env.example .env
# Set DATABASE_URL to a PostgreSQL database
npm run db:generate
npm run db:migrate
npm run db:seed
npm run dev
```

Open http://localhost:3000.

## Backend and database

The Prisma schema is in `prisma/schema.prisma`. It includes users and roles, sessions, courses, lessons, learning progress, bookmarks, duas, and historical events.

For local development, create and apply migrations with `npm run db:migrate`. For deployed environments, apply committed migrations with `npm run db:migrate:deploy`. The seed command is idempotent and can be run with `npm run db:seed`.

### API

Public read endpoints:
- `GET /api/health`
- `GET /api/learning-modules` (optional `?category=TARİH`)
- `GET /api/duas`
- `GET /api/history`

Authentication:
- `POST /api/auth/register` — create an account; password must contain at least 12 characters.
- `POST /api/auth/login` — authenticate and issue a session cookie.
- `POST /api/auth/logout` — revoke the current session.
- `GET /api/auth/me` — return the current authenticated user.

Authenticated user endpoints:
- `GET /api/progress` and `POST /api/progress` — read or upsert the current user's lesson progress.
- `GET /api/bookmarks`, `POST /api/bookmarks`, and `DELETE /api/bookmarks` — manage the current user's bookmarks.

Editor / administrator endpoints:
- `POST /api/editor/courses` — create an unpublished course draft.
- `PATCH /api/editor/courses/:id` — update course content; only ADMIN may change publication status.

Administrator endpoints:
- `GET /api/admin/users` — list users.
- `PATCH /api/admin/users` — change a user's role. The last administrator cannot be demoted.

Without `DATABASE_URL`, catalogue APIs return bundled starter content. Authentication and persistent account features require PostgreSQL.

### Session and security notes

- Passwords are hashed with bcrypt; plaintext passwords are never stored.
- Session tokens are generated using a cryptographically secure random source. Only SHA-256 token hashes are stored in the database.
- Session cookies are HTTP-only, SameSite=Lax, and Secure in production.
- User-facing progress and bookmark queries are always scoped to the authenticated user.
- New registrations always receive the USER role. Role changes are restricted to ADMIN accounts.
- Configure HTTPS in production and keep database credentials outside source control.

Before public launch, add distributed rate limiting to authentication endpoints, email verification, password reset, security event logging, and automated security testing. The current authentication foundation is not a substitute for a full security review.

## Deploy to Vercel

1. Import `enesdoudouzi-sys/haremeyn360` into Vercel.
2. Framework preset: **Next.js**; Root Directory: `./`.
3. Build command: `npm run build`; Install command: `npm install`.
4. Add `DATABASE_URL` in Vercel Project → Settings → Environment Variables after creating a PostgreSQL database.
5. Apply migrations with `npm run db:migrate:deploy` from a secure deployment job or controlled environment.
6. Every push to `main` can trigger an automatic deployment.

No secrets belong in GitHub source files. Use Vercel environment variables for production credentials.
The first administrator must be provisioned manually by an authorized operator through a secure database session after registration, for example by updating the role for the verified account email to `ADMIN`. There is deliberately no public administrator-registration endpoint.


## Content quality note

This is an evolving product foundation. The included historical and religious content is introductory starter material, not a comprehensive scholarly reference. Before public educational use, expand it with cited primary/academic sources and qualified editorial review.
