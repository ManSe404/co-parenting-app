---
id: "host"
name: "Static host"
description: "Serves the built files of the site."
kind: system
zone: "Outside"
status: unchecked
evidence: document
checked: "2026-12-26"
repo: "coparenting-app"
links:
  - to: "site"
    what: "serves HTML, JS and CSS over HTTPS"
---
# Static host

## What it does

Serves `dist/` from `npm run build`. Cloudflare Pages by the plan, GitHub Pages as an option for forks.

## Where it runs

At the host. Which host serves the owner's copy is open ([overview](../overview.md#open)).

## Workflow

A push to `main` builds and publishes, where the copy is set up so.

## Code

`astro.config.mjs`, `.github/workflows/pages.yml`.

## Runbook

[Deployment](../../operations/deployment.md).
