---
project: "Co-parenting app"
prefix: "CPA"
valid_as_of: "2026-12-26"
version: "0.1.0"
owner: "Stefan"
sources: ["the code at the commit this page was built from", "npm test, npm run check, npm run build, npm run smoke and supabase test db against a local Supabase on 2026-12-26"]
not_checked: ["a hosted Supabase project and a deployed copy", "the Edge Function and Realtime, which the local database does not run", "documents not touched since their last-checked date"]
---
# Documentation

The app is a shared space for two separated parents of one child, where anything that concerns both needs the
other parent's consent and the database enforces it.

The same facts as one page: the project notebook, [index.html](index.html), drawn from the headers of these files
by `make docs` and never edited by hand.

Read in this order:

| # | Document | What it answers | Status | Last checked |
|---|---|---|---|---|
| 1 | [product/vision.md](product/vision.md) | the problem, how the app solves it, why this way, for whom, what it is not, how we know it works | current | 2026-11-22 |
| 2 | [product/features/README.md](product/features/README.md) | every feature, its status and where it lives in the code | current | 2026-11-16 |
| 3 | [product/glossary.md](product/glossary.md) | the Serbian words of the screens, the code and the database | current | 2026-11-16 |
| 4 | [product/features/home.md](product/features/home.md) | what the home screen shows | current | 2026-11-16 |
| 5 | [product/features/items.md](product/features/items.md) | items, their states, the board, the list and the history | current | 2026-11-16 |
| 6 | [product/features/calendar.md](product/features/calendar.md) | stays, activities, and why every change is a proposal | current | 2026-11-16 |
| 7 | [product/features/record.md](product/features/record.md) | the child's record and its change log | current | 2026-11-16 |
| 8 | [product/features/documents.md](product/features/documents.md) | documents, the trash, deleting for good | current | 2026-11-16 |
| 9 | [product/features/accounts.md](product/features/accounts.md) | sign-in, MFA, the family space, the invitation, profiles | current | 2026-11-16 |
| 10 | [product/features/notifications.md](product/features/notifications.md) | e-mail notifications and live updates | current | 2026-11-16 |
| 11 | [product/features/privacy.md](product/features/privacy.md) | the privacy page, export, deleting a family space or an account | current | 2026-11-16 |
| 12 | [design/screens.md](design/screens.md) | how the screens were planned, with the look and the navigation as built | current | 2026-11-16 |
| 13 | [roadmap.md](roadmap.md) | phases and their status, what is not built, structural work in priority order, where the plan and the code differ, the plan's data, tests and decisions | current | 2026-12-26 |
| 14 | [architecture/overview.md](architecture/overview.md) | how it is built: context, building blocks, flows, data, deployment | current | 2026-11-16 |
| 15 | [architecture/crosscutting.md](architecture/crosscutting.md) | security, privacy, errors, observability | current | 2026-11-16 |
| 16 | [adr/README.md](adr/README.md) | why there are no decision records, and where the rules are kept | current | 2026-12-10 |
| 17 | [diagrams/context.md](diagrams/context.md) | who uses it and which outside systems it talks to | current | 2026-11-16 |
| 18 | [diagrams/container.md](diagrams/container.md) | the parts that run and how they talk | current | 2026-11-16 |
| 19 | [diagrams/proposal-flow.md](diagrams/proposal-flow.md) | a calendar proposal from one parent to the other | current | 2026-11-16 |
| 20 | [diagrams/notification-flow.md](diagrams/notification-flow.md) | a change becoming an e-mail | current | 2026-11-16 |
| 21 | [reference/codebase.md](reference/codebase.md) | the map of the code | current | 2026-12-26 |
| 22 | [architecture/components/site.md](architecture/components/site.md) | the static site: what it does, how to run it, its contracts | current | 2026-12-26 |
| 23 | [architecture/components/database.md](architecture/components/database.md) | the Supabase schema and rules: running, testing, deploying, contracts | current | 2026-12-26 |
| 24 | [architecture/components/sender.md](architecture/components/sender.md) | the Edge Function that sends e-mail: request, answers, secrets | current | 2026-12-26 |
| 25 | [reference/data-model.md](reference/data-model.md) | tables, functions, triggers, storage, Realtime, schedules | current | 2026-11-16 |
| 26 | [reference/configuration.md](reference/configuration.md) | every setting by name and where it is set | current | 2026-12-26 |
| 27 | [guides/setup.md](guides/setup.md) | running the demo and the local database | current | 2026-11-16 |
| 28 | [guides/development.md](guides/development.md) | checks, how the code is organised, conventions | current | 2026-12-26 |
| 29 | [operations/deployment.md](operations/deployment.md) | deploying your own copy and checking it | current | 2026-11-16 |
| 30 | [architecture/components/](architecture/components/site.md) | one file per part that runs or stores, with its links, status and runbook: the source of the notebook's diagram | current | 2026-12-26 |
| 31 | [architecture/runtime.md](architecture/runtime.md) | the flows that matter, as steps | current | 2026-12-26 |
| 32 | [architecture/personal-data.md](architecture/personal-data.md) | what is kept about the parents and the child, why, how long, how it is protected | current | 2026-12-26 |
| 33 | [architecture/risks.md](architecture/risks.md) | the risks, and where two sources disagree | current | 2026-12-26 |
| 34 | [guides/testing.md](guides/testing.md) | the four layers of tests and what runs in CI | current | 2026-12-26 |
| 35 | [reference/cli.md](reference/cli.md) | every npm script and make target | current | 2026-12-26 |

Kept so every repository has the same places, each one short and pointing at where the content is:
[product/users-and-problems.md](product/users-and-problems.md), [architecture/data.md](architecture/data.md),
[architecture/deployment.md](architecture/deployment.md), [reference/api.md](reference/api.md),
[guides/release.md](guides/release.md).

## Rules and open decisions

The rules anyone working on the code must keep are in [AGENTS.md](../AGENTS.md). Open decisions are under "Open" in
[roadmap.md](roadmap.md#open) and [architecture/overview.md](architecture/overview.md#open).

Next to the code, in Serbian: [supabase/README.md](../supabase/README.md) (the database folder) and
[supabase/functions/obavestenja/README.md](../supabase/functions/obavestenja/README.md) (setting up the sender).

**Layout.** product/ holds the why and the what, design/ the screens, roadmap.md the phases, architecture/ how it
is built, adr/ a note that there are no decision records, diagrams/ the Mermaid diagrams, reference/ what exists,
architecture/components/ one file per part (the three deployed separately among them), guides/ how to work on it and operations/ how to run a
copy. Some documents end with the original plan text, translated from Serbian. A change updates the documents it
makes wrong in the same commit.
