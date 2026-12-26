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

Shows the screens and holds the rules as pure TypeScript for the demo and the forms; the database enforces the same rules. Data access is behind the `Izvor` interface with a demo and a database implementation. Details: [site](../../reference/services/site.md).

## Where it runs

In the parent's browser. Demo mode keeps its data in that browser only.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 1, 2 and 5.

## Code

`src/pages/`, `src/components/`, `src/lib/` (`supabase.ts` the one client, `izvor*.ts`, `nalog.ts`).

## Runbook

`npm test`, `npm run check`, `npm run build`, `npm run smoke`. Without the two public settings the build is the demo.
