# Codebase

Entry points: `npm run dev` and `npm run build` run Astro with `astro.config.mjs`; every page in `src/pages/`
mounts one Svelte screen. The database is `supabase/migrations/`, and the sender is
`supabase/functions/obavestenja/index.ts`. Names follow the Serbian interface ([glossary](../product/glossary.md));
comments are in English.

## Top level

| Path | What it is |
|---|---|
| `astro.config.mjs` | static output, `BASE_PATH`, Svelte; with `BAZA=lokalno` it takes the local Supabase address and key from the CLI |
| `svelte.config.js`, `tsconfig.json` | Svelte preprocessing; strict TypeScript, which leaves out `supabase/functions` (Deno) |
| `eslint.config.js` | the linter: the recommended rules of ESLint, typescript-eslint and the Svelte and Astro plugins; leaves out build output, generated code and `docs/` |
| `package.json`, `package-lock.json`, `.node-version` | scripts and dependencies, their locked versions; the Node version for builds |
| `public/` | `favicon.svg` |
| `scripts/` | browser smoke tests over the Chrome DevTools protocol (`smoke-demo.mjs`, `smoke-nalog.mjs`), with `fixtures/` (a timetable as CSV and as a picture) |
| `src/` | the site |
| `supabase/` | migrations, database tests, the Edge Function and the local configuration |
| `.github/workflows/checks.yml` | CI on every pull request and on `main`: lint, tests, checks, build, the demo smoke test, and the migrations, pgTAP tests and generated types on a local Supabase; required by the branch ruleset |
| `Makefile` | the same verbs as the npm scripts (`make help`), plus `docs` and `docs-check` for the notebook `docs/index.html` |
| `.env.example`, `supabase/.env.example` | the settings of the build and of the local Supabase, placeholders only |
| `.github/workflows/pages.yml` | the optional GitHub Pages deploy |
| `docs/` | these documents |
| `README.md`, `LICENSE` | the introduction; the MIT licence |
| `AGENTS.md`, `CLAUDE.md` | the rules anyone working on the code must keep; `CLAUDE.md` only points to `AGENTS.md` |
| `.gitignore` | keeps `node_modules/`, `dist/`, `.astro/` and `.env` files (all but `.env.example`) out of git |

Three parts are deployed separately: the site (`src/`, built to `dist/`), the database (`supabase/migrations/`) and
the sender (`supabase/functions/obavestenja/`). Each has its file under
[architecture/components/](../architecture/components/site.md): [site](../architecture/components/site.md),
[database](../architecture/components/database.md), [sender](../architecture/components/sender.md). Which feature
lives where: [product/features/README.md](../product/features/README.md).

## src/pages and src/layouts

| Page | Screen | Layout |
|---|---|---|
| `index.astro` (`/`) | `Pocetna` | `App.astro` |
| `stavke/` | `Stavke` (board, list, history) | `App.astro` |
| `stavka/` | `StavkaDetalj` | `App.astro` |
| `nova/` | `NovaStavka` | `App.astro` |
| `kalendar/` | `Kalendar` | `App.astro` |
| `karton/` | `Karton` | `App.astro` |
| `dokumenti/` | `Dokumenti` | `App.astro` |
| `podesavanja/` | `Podesavanja` | `App.astro` |
| `prijava/` | `Prijava` | `Ulaz.astro` |
| `mfa/` | `Mfa` | `Ulaz.astro` |
| `dobrodosli/` | `Dobrodosli` | `Ulaz.astro` |
| `poziv/` | `Poziv` | `Ulaz.astro` |
| `privatnost.astro` | the public privacy notice | `Ulaz.astro` |

`App.astro` is the app's frame: fonts, styles, navigation, the guard (`Cuvar`), the demo parent switcher, and the
mode decided before the page paints. `Ulaz.astro` frames the screens before the app.

## src/components

One folder per feature, named as in [product/features/](../product/features/README.md). A screen imports from its
own folder, from `shared/` and from `src/lib/`.

| Folder | Components |
|---|---|
| `home/` | `Pocetna` |
| `items/` | `Stavke`, `Tabla`, `ListaStavki`, `IstorijaDogovora`, `StavkaDetalj`, `StavkaForma`, `NovaStavka`, `OznakeStavke`, `PotezDijalog` |
| `calendar/` | `Kalendar` (the screen: data, selection, which dialog is open), its parts `ZahtevKartica` (one waiting request), `MesecPrikaz`, `NedeljaPrikaz`, `RasporedPrikaz` (the views), `IzabraniDan`, `IstorijaPromena`, and the dialogs `PregledDijalog` (detail of a handover or an activity), `PredlogKalendara`, `PredlogAktivnosti`, `PomeriDijalog` |
| `record/` | `Karton`, `RasporedCasova` |
| `documents/` | `Dokumenti`, `DokumentDodaj`, `DokumentPolja`, `DokumentPregled`, `ObrisaniDokumenti` |
| `accounts/` | `Prijava`, `Mfa`, `MfaPodesavanje`, `Dobrodosli`, `Poziv`, `PozoviRoditelja` |
| `settings/` | `Podesavanja`, `ProfilRoditelja`, `ObavestenjaPodesavanje`, `BrisanjePorodice` |
| `shell/` | what `App.astro` mounts around every screen: `Cuvar` (the guard), `DemoBiracRoditelja` (demo only), `NalogMeni` |
| `shared/` | `Ikona` (line icons), `RazlogDijalog` (asks for a required reason) |

## src/lib

| Module | What it holds |
|---|---|
| `tipovi.ts` | the domain types |
| `osnova.ts` | fixed labels: the areas, the two parent roles, the repository address |
| `domen.ts` | item rules: whose turn, urgent, state changes, the home summary, the board columns |
| `kalendar.ts`, `kalendar-opis.ts`, `kalendar-prikaz.ts`, `kalendar-ekran.ts` | stays and calendar requests; their wording; what the views draw; what the calendar screen works out (days of a view, its title, who answers which request) |
| `dogadjaji.ts` | activities: repetition, layout of overlapping blocks, a drag as a proposal |
| `karton.ts`, `raspored-casova.ts` | the record and its change log; the school timetable (by hand, CSV, `.xlsx`, a picture) |
| `istorija.ts` | the history of agreements |
| `dokumenti.ts`, `slike.ts` | document rules; getting a photo ready for upload |
| `profil.ts` | parent profile checks |
| `obavestenja.ts` | the notification choice |
| `osvezavanje.ts` | one refresh per burst of change signals |
| `prevlacenje.ts` | dragging board cards with mouse or finger, without a library |
| `izvoz.ts` | CSV export |
| `format.ts` | Serbian dates, deadlines, greetings and counts for display |
| `putanje.ts`, `usmeri.ts` | app paths under `BASE_PATH`, safe redirects, where to go after sign-in |
| `supabase.ts` | the Supabase client, typed with the generated database types, and the mode (demo or database) |
| `generated/database.types.ts` | the database's tables and functions as TypeScript, generated by `npm run types:baza`; never edited by hand; `supabase.ts` types the client with it |
| `struktura.test.ts` | fails when a screen, layout or page calls the Supabase client |
| `izvor.ts` | the data source interface, and the choice between the demo and the database |
| `izvor-supabase.ts` | items, calendar and record in the database, with the Realtime channel |
| `dokumenti-izvor.ts`, `dokumenti-supabase.ts` | documents: the choice of source, and the database and bucket side |
| `profil-izvor.ts` | parent profiles, in the browser for the demo or in `roditelj` |
| `mock/` | the demo: example data (`seed.ts`), the browser data source, example documents drawn in the browser |
| `nalog.ts`, `pristup-spreman.ts` | sign-in, MFA, family space, invitation; the signal that the guard is done |
| `*.test.ts` | Vitest tests next to the module they test |

`src/styles/global.css` holds the design tokens and the light and dark themes.

## supabase

| Path | What it is |
|---|---|
| `migrations/` | schema, RLS, functions, triggers, Realtime, schedules; see [data-model.md](data-model.md) |
| `tests/` | pgTAP tests, `npm run test:baza` |
| `functions/obavestenja/` | the Edge Function that sends notification e-mails, with its setup guide |
| `config.toml` | the local Supabase: ports 8041 to 8048, auth settings, `max_rows` |
| `README.md` | what is in the folder and how migrations reach a hosted project (in Serbian) |
| `.gitignore` | the Supabase CLI's working folders and local env files |
