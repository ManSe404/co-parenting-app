---
id: "storage"
name: "Storage"
description: "The private bucket dokumenti."
kind: store
zone: "Supabase project"
status: unchecked
evidence: document
checked: "2026-12-26"
repo: "coparenting-app"
links: []
personal_data:
  - data: "CPA-PD-4"
    retention: "until both parents delete the family space, or the parent deletes the account"
    status: within
---
# Storage

## What it does

Keeps the families' files as `<family>/<uuid>.<ext>`; a file opens through a signed link valid for 10 minutes.

## Where it runs

In the Supabase project.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 5.

## Code

`supabase/migrations/20261104020000_dokumenti.sql` and later; `src/lib/dokumenti-supabase.ts`.

## Runbook

Nobody can replace a file, and nobody can remove one without both parents.
