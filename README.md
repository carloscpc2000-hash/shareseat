# ShareSeat — Irish car-sharing platform

A BlaBlaCar-style cost-sharing platform for Ireland: drivers publish long-distance trips or
recurring home-to-work commutes, passengers search and book a seat, and the price per seat is
capped automatically so the service stays within Ireland's cost-sharing exemption from SPSV (taxi)
licensing. See `/safety-regulation` in the running app for the legal explanation.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, Prisma + Postgres, NextAuth v5 (credentials), Zod.

## Running it locally

This machine doesn't have a global Node.js/npm install, so a local copy of Node 20 LTS lives in
`.tools/node` (ignored by git, downloaded from nodejs.org). To run any command below, put it on
your PATH first, or install Node normally on a machine that has it and skip this step:

```bash
export PATH="$PWD/.tools/node/bin:$PATH"   # only needed if you don't already have Node/npm
npm run dev
```

Then open http://localhost:3000.

Other useful commands:

```bash
npx prisma studio    # browse/edit the database
npx prisma db push   # sync the schema to your database
npm run build        # production build
npx eslint .          # lint
```

## Database setup (required before anything works)

This app needs a real Postgres database reachable over the network — a local SQLite file (what
earlier versions of this project used) doesn't work once deployed, because serverless hosts like
Netlify have no persistent disk shared between requests.

1. Create a free Postgres database — [Neon](https://neon.tech) or
   [Supabase](https://supabase.com) both have a free tier and give you a connection string in
   under a minute. (Netlify also offers its own "Neon" database extension directly from the site
   dashboard, which saves a step.)
2. Copy `.env.example` to `.env` and paste that connection string into `DATABASE_URL`, and generate
   a real `AUTH_SECRET` (`openssl rand -base64 32`).
3. Push the schema to that database:
   ```bash
   export PATH="$PWD/.tools/node/bin:$PATH"
   npx prisma db push
   ```

## Deploying (e.g. to Netlify)

1. Make sure the project is in a Git repository connected to Netlify (Netlify's build needs to run
   `npm install` + `next build` itself — it can't run a Next.js app with a database from a plain
   drag-and-drop folder upload).
2. In the Netlify site dashboard → **Site configuration → Environment variables**, add the same
   three variables from your `.env`: `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL`.
3. Trigger a deploy. `postinstall` runs `prisma generate` automatically as part of Netlify's build,
   so the Prisma Client is always regenerated for Netlify's environment.

## Before going live

- Fill in the real company details in [`src/lib/legal-constants.ts`](src/lib/legal-constants.ts)
  (legal name, CRO number, registered address, contact emails) — they currently show as
  `[PLACEHOLDER]` text on every legal page and in the footer.
- Driver licence/insurance/vehicle checks are currently self-certified checkboxes only — no
  document verification. That's flagged on `/safety-regulation` as a known limitation; consider
  adding real verification before scaling up.
