# ericfletcher.xyz — Eric Fletcher, Fractional / Contract Product Manager

Personal freelance site for Eric Fletcher: one-niche positioning around
healthcare & enterprise SaaS fractional/contract PM, plus team-leadership
services (Release Train Engineer, Fractional Scrum Master).

**Live:** https://ericfletcher.xyz

## Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS 3, shadcn-style UI (`components/ui`), Framer Motion
- **Database:** Neon serverless Postgres via the Prisma adapter
- **Auth:** NextAuth (Prisma adapter, bcrypt password auth) for the admin CRM
- **Deployment:** Cloudflare Workers via OpenNext (`@opennextjs/cloudflare`)
- **Lead routing:** contact form submissions saved to Postgres, synced to
  Otterly CRM, and emailed via Resend
- **CI/CD:** GitHub Actions (`ci.yml` for checks, `deploy.yml` for deploy)

## Getting started

```bash
npm install
cp .dev.vars.example .dev.vars   # then fill in real values
npm run dev                       # dev server on http://localhost:3000
```

The app reads `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `NEXTAUTH_SECRET`,
`NEXTAUTH_URL`, `OTTERLY_API_URL`, and `OTTERLY_API_KEY` from `.env` /
`.dev.vars`. `next dev` reads `.env`; `npm run preview` reads `.dev.vars`.
These files are gitignored — never commit real credentials.

> On this machine port 3000 may be taken by another dev server; Next falls
> back to the next free port (commonly 3001).

### Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled Neon Postgres connection string |
| `DATABASE_URL_UNPOOLED` | Direct Neon string for migrations |
| `NEXTAUTH_SECRET` | NextAuth JWT secret |
| `NEXTAUTH_URL` | Canonical site URL |
| `OTTERLY_API_URL` | Otterly leads API base |
| `OTTERLY_API_KEY` | Otterly leads bearer token |
| `RESEND_API_KEY` | Email notifications (deploy only, as a secret) |
| `CONTACT_NOTIFICATION_EMAIL` / `CONTACT_FROM_EMAIL` | Contact lead email routing (`wrangler.jsonc`) |

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Generate Prisma client + `next build` |
| `npm run lint` | Run ESLint |
| `npm run preview` | Build + preview the OpenNext Worker output locally |
| `npm run deploy` | Build + deploy to Cloudflare Workers |
| `npm run cf-typegen` | Regenerate Cloudflare bindings types |

## Structure

- `app/` — Next.js route tree (`page.tsx` composes the homepage sections;
  `admin/` dashboard + login; `api/` route handlers)
- `components/` — one component per homepage section (hero, about, services,
  portfolio, skills, testimonials, contact, header/footer, how-we-work)
- `lib/` — shared utilities incl. `email.ts` (Resend notifications)
- `prisma/` — schema + migrations
- `public/` — static assets (headshot, favicon, `sprintretro-card.png`)
- `.github/workflows/` — `ci.yml` (type-check, lint, build) and `deploy.yml`
  (migrate DB, build, deploy to Cloudflare, push runtime secrets)

## Deploy (GitHub Actions)

Pushing to `main` runs two workflows. `deploy.yml` requires these GitHub
secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `DATABASE_URL`,
`DATABASE_URL_UNPOOLED` (optional, falls back), `NEXTAUTH_SECRET`,
`NEXTAUTH_URL`, `OTTERLY_API_URL`, `OTTERLY_API_KEY`, `RESEND_API_KEY`.
Build-time needed values come from the env block in `deploy.yml`; the Deploy
job pushes the secret values (DATABASE_URL, NEXTAUTH_SECRET, OTTERLY_API_KEY,
RESEND_API_KEY) to the Worker at runtime.

## Dependencies & security

- Node 22, npm.
- Next.js pins a patched security release (16.5.3). The local build gate
  blocks known-vulnerable versions and suggests `experimental.agentUpgrade`
  (`next.config.mjs`). Don't downgrade the pinned Next version for a build.

## Note on generated files

- `AGENTS.md` / `CLAUDE.md` are auto-maintained by the Next.js agent-rules
  tooling; committing their updates keeps the tree clean.
- `.env`, `.env.local`, `.dev.vars`, `.open-next/`, `.next/` are gitignored.
