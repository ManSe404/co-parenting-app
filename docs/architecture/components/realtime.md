---
id: "realtime"
name: "Realtime"
description: "Change signals for the shared tables, one channel per family."
kind: service
zone: "Supabase project"
status: unchecked
evidence: document
checked: "2026-12-26"
repo: "coparenting-app"
links:
  - to: "site"
    what: "sends change signals, WebSocket"
---
# Realtime

## What it does

Tells the other parent's open screen that something changed; the screen re-reads 500 ms after the last signal.

## Where it runs

In the Supabase project. Not run by the local database.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 3.

## Code

`supabase/migrations/20261111030000_realtime.sql`, `src/lib/osvezavanje.ts`.

## Runbook

Not covered by a live test: the policies and the RLS tests cover it.
