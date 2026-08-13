# BNCC CU — Unified Platform

Official mobile-first, production-quality website for the **Bangladesh National Cadet Corps (BNCC) contingent at the University of Chittagong (CU)**, uniting the Army, Navy, and Air wings equally under a single modern Cloudflare stack.

## Wings

- **Army Wing**: Karnaphuli Regiment
- **Navy Wing**: 52 BNCC Flotilla, Chattogram
- **Air Wing**: 57 BNCC Squadron, Chattogram

## Motto

`Knowledge · Discipline · The Volunteers`

---

## Technology Stack & Architecture

- **Frontend**: Astro v5 (`output: 'server'`)
- **Styling**: Tailwind CSS with custom BNCC heraldic wing themes
- **Adapter**: `@astrojs/cloudflare`
- **Hosting**: Cloudflare Pages (`bncc-cu`)
- **Database**: Cloudflare D1 (`bncc-cu-db` / binding `DB`)
- **Storage**: Cloudflare R2 (`bncc-cu-media` / binding `MEDIA_BUCKET`)
- **Language**: TypeScript

### Data Architecture: D1-Driven vs. Static Code

To ensure wing leadership can update operational information without code redeployments while preserving design parity, content is cleanly partitioned:

| Data Layer | Storage Location | Content Handled |
| :--- | :--- | :--- |
| **D1 Database (`wings` table)** | Cloudflare D1 SQL | **Dynamic Officer-Editable Content**:<br>• `unit_name`, `puo_name`, `puo_contact`<br>• `role_summary`, `service_type`<br>• `parent_coverage`, `established_info`<br>• `facebook_url`, `facebook_display`, `followers_count`<br>• `notices`, `events`, `applications` |
| **Static Code (`src/data/cuWings.ts`)** | Version-Controlled TypeScript | **Non-Editable Design Tokens & Configs**:<br>• Color themes (`accentColor`, `badgeDotClass`, etc.)<br>• Asset file paths (`coverImage`, `logoImage`)<br>• Gallery layout configurations |

---

## Cloudflare Isolated Resources

This project is completely isolated from all other Cloudflare projects in the account:

- **Cloudflare Pages Project**: `bncc-cu`
- **D1 Database**: `bncc-cu-db` (Binding: `DB`)
- **R2 Bucket**: `bncc-cu-media` (Binding: `MEDIA_BUCKET`)

---

## Local Development & Database Migrations

### 1. Install Dependencies

```bash
npm install
```

### 2. Local D1 Database Migrations

Apply database schema, metadata extensions, and wing seed records to local Wrangler D1:

```bash
npx wrangler d1 execute bncc-cu-db --local --file=./migrations/0000_initial_schema.sql
npx wrangler d1 execute bncc-cu-db --local --file=./migrations/0001_seed_wings.sql
npx wrangler d1 execute bncc-cu-db --local --file=./migrations/0002_extend_wings.sql
npx wrangler d1 execute bncc-cu-db --local --file=./migrations/0003_seed_wing_meta.sql
```

### 3. Remote D1 Database Migrations (Cloudflare Production)

```bash
# Apply schema, extensions, and seed data to production D1
npx wrangler d1 execute bncc-cu-db --remote --file=./migrations/0000_initial_schema.sql
npx wrangler d1 execute bncc-cu-db --remote --file=./migrations/0001_seed_wings.sql
npx wrangler d1 execute bncc-cu-db --remote --file=./migrations/0002_extend_wings.sql
npx wrangler d1 execute bncc-cu-db --remote --file=./migrations/0003_seed_wing_meta.sql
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

## Fact Audit & Photo Sourcing Governance

- **Fact Audit (`AUDIT.md`)**: Tracks all checkable factual claims requiring verification from PUO/CO officers or official University/BNCC gazettes. Unverified claims display `<TodoBadge inline label="[TODO: verify before publishing]" />`.
- **Photo Sourcing (`PHOTO_SOURCING.md`)**: Catalogs all 163 Facebook-sourced photographs with explicit permission requirements noted.
