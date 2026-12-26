# Testing

Five layers, all without a hosted project or a secret:

- `npm run lint`: ESLint with the Svelte and Astro plugins.
- `npm test`: the rules in `src/lib/` (Vitest).
- `npm run check`: astro check and svelte-check, failing on any warning.
- `npm run smoke`: the demo flow in headless Chrome against a running build.
- `npm run test:baza`: the database's rules (pgTAP, `supabase/tests/`) against the local Supabase from
  `npm run baza`, and `npm run types:baza:check` for the generated types.

CI runs all of them on every pull request. `npm run smoke:nalog`, two real accounts in separate browsers, runs by
hand. The commands and what they need are in [development.md](development.md#checks).
