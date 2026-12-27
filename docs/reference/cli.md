# Commands

The app has no command line of its own. The commands for working on it are the npm scripts, also reachable as
`make` targets (`make help`):

| Command | What it does |
|---|---|
| `npm run dev` | the demo on port 8040 |
| `npm run dev:baza` | the app against the local Supabase |
| `npm run baza`, `npm run baza:stop` | start and stop the local Supabase (Docker) |
| `npm test` | the app's rules (Vitest) |
| `npm run lint` | ESLint with the Svelte and Astro plugins (`eslint.config.js`) |
| `npm run check` | astro check and svelte-check with no warnings |
| `npm run build`, `npm run preview` | the static site in `dist/`, and serving it |
| `npm run smoke` | the demo in headless Chrome |
| `npm run smoke:nalog` | two real accounts against the local Supabase |
| `npm run test:baza` | the database's rules (pgTAP) |
| `npm run types:baza` | regenerate `src/lib/generated/database.types.ts` from the local database |
| `npm run types:baza:check` | fail when that file no longer matches the schema |
| `make docs`, `make docs-check` | redraw and check the project notebook `docs/index.html` |
