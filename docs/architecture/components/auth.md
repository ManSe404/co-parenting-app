---
id: "auth"
name: "Supabase Auth"
description: "Accounts: e-mail and password, TOTP MFA, optional Google sign-in."
kind: service
zone: "Supabase project"
status: unchecked
evidence: document
checked: "2026-12-26"
repo: "coparenting-app"
links:
  - to: "database"
    what: "issues the JWT the policies read"
personal_data:
  - data: "CPA-PD-1"
    retention: "until the parent deletes the account"
    status: within
---
# Supabase Auth

## What it does

Signs parents in and holds their credentials. The e-mail is the login name; there is no passwordless sign-in.

## Where it runs

In the Supabase project.

## Workflow

[Overview, runtime flows](../overview.md#runtime-flows) 1.

## Code

`supabase/config.toml` `[auth]`; the app's side is `src/lib/nalog.ts`.

## Runbook

Site URL, redirect URLs, SMTP and password rules are set in the hosted project's dashboard ([configuration](../../reference/configuration.md#supabase-auth)).
