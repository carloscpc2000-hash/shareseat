# ShareSeat — Irish car-sharing platform

A BlaBlaCar-style cost-sharing platform for Ireland: drivers publish long-distance trips or
recurring home-to-work commutes, passengers search and book a seat, and the price per seat is
capped automatically so the service stays within Ireland's cost-sharing exemption from SPSV (taxi)
licensing. See `/safety-regulation` in the running app for the legal explanation.

## Stack

Next.js (App Router) + TypeScript + Tailwind CSS, Prisma + SQLite, NextAuth v5 (credentials), Zod.

## Running it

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
npx prisma studio       # browse/edit the local SQLite database
npx prisma migrate dev  # apply schema changes
npm run build           # production build
npx eslint .            # lint
```

## Before going live

- Fill in the real company details in [`src/lib/legal-constants.ts`](src/lib/legal-constants.ts)
  (legal name, CRO number, registered address, contact emails) — they currently show as
  `[PLACEHOLDER]` text on every legal page and in the footer.
- Replace `AUTH_SECRET` in `.env` with a freshly generated secret (`openssl rand -base64 32`).
- Set `ADMIN_EMAIL` in `.env` to the real moderator account that should see `/admin/reports`.
- Switch the Prisma `datasource` in `prisma/schema.prisma` from SQLite to a real database
  (e.g. Postgres) for production.
- Driver licence/insurance/vehicle checks are currently self-certified checkboxes only — no
  document verification. That's flagged on `/safety-regulation` as a known limitation; consider
  adding real verification before scaling up.
