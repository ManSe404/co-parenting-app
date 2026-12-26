---
id: "database"
name: "Database"
description: "Postgres with row-level security, security definer functions, triggers and schedules, reached through PostgREST."
kind: store
zone: "Supabase project"
status: ok
evidence: code
checked: "2026-12-26"
repo: "coparenting-app"
links:
  - to: "realtime"
    what: "publishes changes of the shared tables"
  - to: "sender"
    what: "POSTs on a schedule through pg_net, with the key from Vault"
personal_data:
  - data: "CPA-PD-1"
    retention: "until both parents delete the family space, or the parent deletes the account"
    status: within
  - data: "CPA-PD-2"
    retention: "until both parents delete the family space, or the parent deletes the account"
    status: within
  - data: "CPA-PD-3"
    retention: "until both parents delete the family space, or the parent deletes the account"
    status: within
  - data: "CPA-PD-4"
    retention: "until both parents delete the family space, or the parent deletes the account"
    status: within
---
# Database

## What it does

Holds every family's data and enforces the rules: clients only read, and every write is a function that checks who is asking.

Holds every family's data and enforces the rules: row-level security for who reads what, `security definer`
functions for every write, triggers for the record's change log and the notification queue, the private bucket
`dokumenti` with its policies, the Realtime publication and the `pg_cron` schedules for the sender. Everything is
in `supabase/migrations/`, applied in file-name order.

Tables, functions, triggers, storage and schedules: [data-model.md](../../reference/data-model.md).

## Where it runs

In the Supabase project; locally with `npm run baza`.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 2 and 4.

## Code

`supabase/migrations/`, `supabase/tests/` (pgTAP), `src/lib/generated/database.types.ts` (generated from the schema).

## Runbook

A merge to `main` applies new migrations to the hosted project. A migration is never edited once applied. CI applies every migration to a fresh local database and runs `supabase test db` first.

## How to run it

```bash
npm run baza        # local Supabase in Docker, without Realtime, Edge runtime and a few other services
npm run test:baza   # pgTAP tests in supabase/tests/
npm run baza:stop
```

`supabase/config.toml` sets the local ports (8041 to 8048), the auth settings and `max_rows`. A local start
applies every migration to an empty database.

## Configuration

Local: `supabase/config.toml`, and `supabase/.env` (never committed) for Google sign-in. Hosted: the dashboard
(Auth URLs, password rules, SMTP), the extensions `pg_cron` and `pg_net`, the Vault entries `obavestenja_url` and
`obavestenja_kljuc`, and the table `dozvoljeni_osnivac`. Details: [configuration.md](../../reference/configuration.md#database).

## Contracts

- **Clients** (the site) may only `select` their own family's rows and call the functions granted to
  `authenticated`; `pogledaj_pozivnicu` is also granted to `anon`.
- **The sender** (the Edge Function `obavestenja`) calls `obavestenja_za_slanje` and `oznaci_poslato` with the
  service role; see [obavestenja.md](sender.md).
- **The schedule** calls `pozovi_obavestenja`, which POSTs to the sender through `pg_net`.
- Migrations are never edited once applied; a change is a new migration with a pgTAP test
  ([guides/development.md](../../guides/development.md)).

## Deployment

`npx supabase db push` after `npx supabase link`, or the Supabase GitHub integration, which applies the migrations
on a push to `main`. CI applies every migration to a fresh local database and runs the pgTAP tests on the pull request; run
`npm run test:baza` locally before merging a migration as well. Steps: [operations/deployment.md](../../operations/deployment.md).
