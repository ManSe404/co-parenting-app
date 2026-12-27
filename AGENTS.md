# Instructions for agents

A shared space for two separated parents of one child: a static Astro and Svelte site that talks straight to a
Supabase project. Start at [docs/README.md](docs/README.md); how to work on the code is in
[docs/guides/development.md](docs/guides/development.md).

## Rules

- The repository is public: no real person's name, the child's included, and no family's real data in code, demo
  data, tests, migrations or documents. The demo uses a neutral child; real data lives only in the database.
- No secret in the repository or the build: the browser gets only the Supabase URL and the publishable key
  (`PUBLIC_SUPABASE_URL`, `PUBLIC_SUPABASE_KEY`); the service-role key stays with the sender and Vault.
- No server of our own: the site is static files, the browser talks to Supabase through `supabase-js`, the rules
  live in SQL migrations in `supabase/migrations/`, and e-mail goes through the Edge Function `obavestenja`.
- A spreadsheet or any export is a one-way copy of the data, never a source of it.
- Clients never write tables: no table gets an insert, update or delete policy for clients. Every write is a
  `security definer` function with `set search_path = ''` that checks who is asking.
- Nothing that concerns both parents changes without the other parent's consent, and the database enforces it:
  `boravak` and `dogadjaj` are written only by `prihvati_zahtev`; closing an item, deleting a document for good
  and deleting the family space need the other parent too.
- A rule lives twice, in a pure module in `src/lib/` and in the database: a change to a rule changes both, with a
  Vitest test and a pgTAP test (`supabase/tests/`).
- Every table of family data carries `porodica_id`, has row-level security with a select policy through
  `moja_porodica()`, and the restrictive `mfa …` policy that requires `aal2` when MFA is on.
- A family space holds two parents at most, one account belongs to one space, and the second parent comes in only
  through an invitation, whose token is stored only as its SHA-256.
- The child's record is edited directly by either parent; its change log `karton_izmena` is written by a database
  trigger, never by the app, and a notification e-mail names the changed field, never its value.
- The e-mail is the login name: no separate username and no e-mail-link (passwordless) sign-in.
- Migrations are never edited once applied; a change is a new migration with a pgTAP test. Run
  `npm run test:baza` before merging one, because a merge to `main` applies it to the hosted project; after one,
  run `npm run types:baza` and commit `src/lib/generated/database.types.ts`, which is generated and never edited.
- Screens, layouts and pages never call the Supabase client (`supabase()`): only the modules in `src/lib/` do
  (`src/lib/struktura.test.ts`).
- A change updates the documents it makes wrong in the same commit.

## Checks

CI runs `npm run lint` (ESLint), `npm test`, `npm run check`, `npm run build`, `npm run smoke` against the built demo, and, on a fresh
local Supabase, every migration, `npm run test:baza` and `npm run types:baza:check`, on every pull request; the job
`checks` is required before a merge. The same verbs as `make` targets: `make help`. After a change under `docs/`
run `make docs`: it redraws the notebook `docs/index.html`, which is never edited by hand.
