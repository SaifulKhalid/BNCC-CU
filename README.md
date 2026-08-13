# BNCC CU — Unified Platform

Official mobile-first, production-quality website for the **Bangladesh National Cadet Corps (BNCC) contingent at the University of Chittagong (CU)**, uniting the Army, Navy, and Air wings equally under a single modern Cloudflare stack.

## Wings

- **Army Wing**: Karnaphuli Regiment
- **Navy Wing**: 52 BNCC Flotilla, Chattogram
- **Air Wing**: 57 BNCC Squadron, Chattogram

## Motto

`Knowledge · Discipline · The Volunteers`

---

## Technology Stack

- **Frontend**: Astro v5 (`output: 'server'`)
- **Styling**: Tailwind CSS
- **Adapter**: `@astrojs/cloudflare`
- **Hosting**: Cloudflare Pages (`bncc-cu`)
- **Database**: Cloudflare D1 (`bncc-cu-db` / binding `DB`)
- **Storage**: Cloudflare R2 (`bncc-cu-media` / binding `MEDIA_BUCKET`)
- **Language**: TypeScript

---

## Cloudflare Isolated Resources

This project is completely isolated from all other Cloudflare projects in the account:

- **Cloudflare Pages Project**: `bncc-cu`
- **D1 Database**: `bncc-cu-db` (Binding: `DB`)
- **R2 Bucket**: `bncc-cu-media` (Binding: `MEDIA_BUCKET`)

---

## Local Development & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Local D1 Database Migrations

Apply database schema and wing seed records to local Wrangler D1:

```bash
npm run d1:migrate:local
```

Alternatively, run individual migration files:

```bash
npx wrangler d1 execute bncc-cu-db --local --file=./migrations/0000_initial_schema.sql
npx wrangler d1 execute bncc-cu-db --local --file=./migrations/0001_seed_wings.sql
```

### 3. Remote D1 Database Migrations (Cloudflare Production)

Before deploying to Cloudflare Pages, create the remote D1 database and apply migrations:

```bash
# Create D1 database
npx wrangler d1 create bncc-cu-db

# Apply schema & seed to production D1
npx wrangler d1 execute bncc-cu-db --remote --file=./migrations/0000_initial_schema.sql
npx wrangler d1 execute bncc-cu-db --remote --file=./migrations/0001_seed_wings.sql
```

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build Project

```bash
npm run build
```

---

## Phase 1 MVP Scope

The following routes are active in Phase 1:

- `/` — Homepage (Hero, Motto, Equal representation wing cards, Latest notices)
- `/about` — BNCC background, CU contingent structure, parent unit hierarchy
- `/wings/army` — Karnaphuli Regiment (D1 dynamic route)
- `/wings/navy` — 52 BNCC Flotilla (D1 dynamic route)
- `/wings/air` — 57 BNCC Squadron (D1 dynamic route)

Any invalid wing slug (e.g. `/wings/unknown`) returns a 404 response.

---

## Factual Accuracy Notice

All unconfirmed PUO names, officer contact information, and unit badges cleanly display the placeholder badge:

`[TODO: confirm with wing officer]`

No official facts or officer credentials have been fabricated.
