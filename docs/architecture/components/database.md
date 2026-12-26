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

Holds every family's data and enforces the rules: clients only read, and every write is a function that checks who is asking. Details: [database](../../reference/services/database.md), [data model](../../reference/data-model.md).

## Where it runs

In the Supabase project; locally with `npm run baza`.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 2 and 4.

## Code

`supabase/migrations/`, `supabase/tests/` (pgTAP), `src/lib/generated/database.types.ts` (generated from the schema).

## Runbook

A merge to `main` applies new migrations to the hosted project. A migration is never edited once applied. CI applies every migration to a fresh local database and runs `supabase test db` first.
