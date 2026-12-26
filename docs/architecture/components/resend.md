---
id: "resend"
name: "Resend"
description: "The e-mail service the sender calls."
kind: system
zone: "Outside"
status: unchecked
evidence: document
checked: "2026-12-26"
repo: "coparenting-app"
links: []
personal_data:
  - data: "CPA-PD-5"
    retention: "by Resend's own retention, not set by this app"
    status: check
---
# Resend

## What it does

Delivers the notification e-mails.

## Where it runs

Outside; a processor of the recipients' e-mail addresses and the e-mail text.

## Workflow

[Notification flow](../../diagrams/notification-flow.md).

## Code

None of ours.

## Runbook

Its API key is a secret of the Edge Function.
