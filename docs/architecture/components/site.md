---
id: "site"
name: "Site"
description: "Static Astro pages with Svelte screens; talks straight to Supabase, or runs as a demo with data in the browser."
kind: service
zone: "Browser"
status: ok
evidence: code
checked: "2026-12-26"
repo: "coparenting-app"
links:
  - to: "auth"
    what: "signs in, MFA, supabase-js over HTTPS"
  - to: "database"
    what: "selects and rpc through PostgREST, HTTPS"
  - to: "storage"
    what: "uploads files and opens signed links, HTTPS"
  - to: "realtime"
    what: "subscribes to one channel per family, WebSocket"
personal_data:
  - data: "CPA-PD-2"
    retention: "demo mode only: in this browser until its storage is cleared"
    status: within
---
# Site

## What it does

Shows the screens and holds the rules as pure TypeScript for the demo and the forms; the database enforces the same rules. Data access is behind the `Izvor` interface with a demo and a database implementation.

Every page in `src/pages/` is a static shell that mounts one Svelte screen in the browser (`client:only`). After the
page loads, the screen reads and writes data through the data source (`src/lib/izvor.ts`): example data in the
browser in the demo, or the Supabase project through `supabase-js` with real accounts. There is no server-side
code; `npm run build` writes plain files to `dist/`.

Pages and the screens they mount: [codebase.md](../../reference/codebase.md#srcpages-and-srclayouts).

## Where it runs

In the parent's browser. Demo mode keeps its data in that browser only.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 1, 2 and 5.

## Code

`src/pages/`, `src/components/`, `src/lib/` (`supabase.ts` the one client, `izvor*.ts`, `nalog.ts`).

## Runbook

`npm test`, `npm run check`, `npm run build`, `npm run smoke`. Without the two public settings the build is the demo.

## How to run it

```bash
npm install
npm run dev         # demo data, http://localhost:8040
npm run dev:baza    # with the local database (after npm run baza)
npm run build       # static files in dist/
npm run preview     # serve dist/ on port 8040
```

Checks: `npm run lint`, `npm test`, `npm run check`, `npm run smoke`, `npm run smoke:nalog` ([guides/development.md](../../guides/development.md)).
CI (`.github/workflows/checks.yml`) runs all but `smoke:nalog` on every pull request.

## Configuration

Read at build time: `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_KEY` (without both, the build is the demo only),
`BASE_PATH` (the sub-path the site is served under) and, for local development, `BAZA`. Details:
[configuration.md](../../reference/configuration.md#build-of-the-site).

## Contracts

- **With the database:** reads with `select` on the tables in [data-model.md](../../reference/data-model.md), writes only
  through the functions listed there, called with `rpc`. The calls live in `src/lib/izvor-supabase.ts`,
  `dokumenti-supabase.ts`, `profil-izvor.ts`, `obavestenja.ts` and `nalog.ts`. The client is typed with the generated
  database types (`src/lib/generated/database.types.ts`), so a table or function that does not exist, or an
  argument a function does not take, fails `npm run check`; the rows read with `select('*')` are still mapped
  to the app's types by hand in those files.
- **With Storage:** uploads to the private bucket `dokumenti` as `<family>/<uuid>.<ext>` and opens files through
  signed links (`src/lib/dokumenti-supabase.ts`).
- **With Realtime:** one channel per family, `postgres_changes` on the shared tables, filtered by `porodica_id`
  (`naPromenu` in `src/lib/izvor-supabase.ts`).
- **With Auth:** e-mail and password, TOTP MFA, optional Google, PKCE flow; e-mail links come back to
  `/prijava/` (`src/lib/nalog.ts`).

## Deployment

Any static host. The repository has an optional GitHub Pages workflow (`.github/workflows/pages.yml`, on a push to
`main` when `OBJAVI_PAGES` is `da`); Cloudflare Pages builds it with `npm run build` and serves `dist/`. Steps:
[operations/deployment.md](../../operations/deployment.md).
