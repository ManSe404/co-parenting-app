# Development

## Checks

```bash
npm run lint         # ESLint with the Svelte and Astro plugins (eslint.config.js)
npm test             # the app's rules (Vitest, src/lib/*.test.ts)
npm run check        # astro check and svelte-check, no errors and no warnings
npm run test:baza    # the database's rules (pgTAP, supabase/tests); needs npm run baza
npm run types:baza   # regenerate src/lib/generated/database.types.ts after a migration; needs npm run baza
npm run smoke        # the demo in headless Chrome: items, board, calendar, record, documents, profile; needs npm run dev
npm run smoke:nalog  # two real accounts in separate browsers; needs npm run baza and npm run dev:baza
npm run build        # the static site in dist/
npm run preview      # serve dist/ on port 8040
```

The smoke scripts look for the app at `http://127.0.0.1:8040`; where the dev server answers only on `localhost`, run
them as `BASE_URL=http://localhost:8040 npm run smoke` ([configuration](../reference/configuration.md#tests)).

CI (`.github/workflows/checks.yml`, the job `checks`) runs `npm run lint`, `npm test`, `npm run check`,
`npm run build` and `npm run smoke` against the built demo (served by `astro preview`) on every pull request and on `main`; the branch
ruleset requires it before a merge. The same job then starts a local Supabase in Docker (`npm run baza`), which
applies every migration to an empty database, runs the pgTAP tests (`npm run test:baza`) and compares the generated
types with the schema (`npm run types:baza:check`): a merge to `main` applies new migrations to the hosted project
through the Supabase GitHub integration, so they are tested before it. Nothing in CI needs a hosted project or a
secret. `npm run smoke:nalog` runs only by hand.

The linter runs the recommended rule sets of ESLint, typescript-eslint, eslint-plugin-svelte and
eslint-plugin-astro, with no rule turned off for the project. Types stay with `npm run check`, so the lint rules
are the ones that need no type information. A name that starts with `_` may stay unused. Where a rule is wrong
for one line, the line carries `eslint-disable-next-line` with the reason above it (three places today: two
short-lived `Map` and `URLSearchParams` objects that nothing reacts to, and the pattern that refuses control
characters in a redirect).

The same verbs exist as `make` targets (`make help`): `install`, `dev`, `lint`, `typecheck`, `test`, `build`,
`smoke`, `test-db`, `check`, and `docs` and `docs-check` for the project notebook `docs/index.html`.

`.env.example` lists the two public build settings, and `supabase/.env.example` the values the local Supabase
reads; both hold placeholders only.

The local database has no Realtime service, so live updates are covered by reading the policies and by the RLS
tests, not by a live run.

## How the code is organised

- A rule lives twice on purpose: once in a pure module in `src/lib/` (no I/O, unit-tested next to it) and once in
  the database, which enforces it. A change to a rule changes both, with a test on each side.
- Screens never touch Supabase directly. They go through the data source (`src/lib/izvor.ts`), which has a demo
  and a database implementation. A new action needs both.
- Clients never write tables. A new write is a `security definer` function with `set search_path = ''`, which
  checks the caller (`prijavljen_sa_mfa`, `moj_prostor`), with `execute` revoked from `public` and `anon` and
  granted to `authenticated`. A new table gets RLS, a `clan cita …` select policy, the restrictive `mfa …` policy
  and, if the other parent should see it live, a place in the `supabase_realtime` publication.
- Migrations are never edited once applied. A change is a new file in `supabase/migrations/` named
  `<YYYYMMDDHHMMSS>_<topic>.sql`, with a pgTAP test in `supabase/tests/`.
- Names follow the Serbian interface ([glossary](../product/glossary.md)); comments are in English.
- The Edge Function runs on Deno and is left out of `tsconfig.json`; it uses plain `fetch`, each call with a
  timeout.
- Commit messages follow the `type: subject` form seen in the history (`feat:`, `fix:`, `docs:`, `ci:`, `build:`).

## Documents

A change updates the documents it makes wrong in the same commit: [reference/](../reference/) and
[architecture/](../architecture/) above all, and [diagrams/](../diagrams/) whenever a part or a flow changes. The
index is [docs/README.md](../README.md).
