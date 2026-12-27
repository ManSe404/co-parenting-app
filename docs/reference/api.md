# API

Not applicable as a separate document: the app has no HTTP API of its own. The browser calls Supabase, and the
contract is the database's functions and readable tables, listed in [data-model.md](data-model.md) and generated
as TypeScript in `src/lib/generated/database.types.ts` (`npm run types:baza`). The one HTTP endpoint of ours, the
Edge Function, is described in [architecture/components/sender.md](../architecture/components/sender.md#contract).
