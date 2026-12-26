---
id: "sender"
name: "Sender (Edge Function obavestenja)"
description: "Deno function that sends the queued notification e-mails through Resend."
kind: service
zone: "Supabase project"
status: unchecked
evidence: document
checked: "2026-12-26"
repo: "coparenting-app"
links:
  - to: "database"
    what: "reads what is due and marks it sent, rpc with the service-role key"
  - to: "resend"
    what: "sends one e-mail per recipient, HTTPS"
personal_data:
  - data: "CPA-PD-5"
    retention: "the queue row lives with the family space"
    status: within
---
# Sender (Edge Function obavestenja)

## What it does

Reads the queue, sends one e-mail per recipient and marks the rows. An e-mail names the changed field of the record, never its value. Details: [obavestenja](../../reference/services/obavestenja.md).

## Where it runs

In the Supabase project, called by `pg_cron`. Not run by the local database.

## Workflow

[Notification flow](../../diagrams/notification-flow.md).

## Code

`supabase/functions/obavestenja/`.

## Runbook

A failed e-mail stays in the queue with its error (`obavestenje.greska`) and is retried for up to 7 days. Without `pg_cron` and `pg_net` no schedule exists and no e-mail goes out ([deployment](../../operations/deployment.md)).
