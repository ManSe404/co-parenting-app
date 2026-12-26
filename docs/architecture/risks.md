---
disagreements:
  - what: "The parts are described twice"
    a: "reference/services/ holds one page for the site, the database and the sender"
    b: "architecture/components/ holds one file per part, the notebook's source"
    kind: lags the code
    action: "merge reference/services/ into the component files once the owner agrees to remove it"
  - what: "Database types"
    a: "src/lib/generated/database.types.ts is generated from the schema and checked by CI"
    b: "src/lib/supabase.ts creates an untyped client, and the data source casts every column by hand"
    kind: lags the code
    action: "roadmap, structural work 4: use the generated types in createClient"
---
# Risks

- **A merge to `main` changes the hosted database.** The Supabase GitHub integration applies new migrations on a
  push to `main`. CI now applies them to a fresh local database and runs the pgTAP tests first, but a migration
  that passes on an empty database can still fail on real data.
- **The rules live twice,** in `src/lib/` and in the database; nothing checks that they agree
  ([overview](overview.md#open)).
- **Notifications can be silently off.** A copy that turns `pg_cron` and `pg_net` on after the migrations ran has
  no schedules and sends no e-mail, with no error ([roadmap](../roadmap.md#structural-work), item 2).
- **A failed registration leaves a file in the bucket** that nobody can see or remove
  ([roadmap](../roadmap.md#structural-work), item 5).
- **Every refresh reads everything,** so the load grows with the family's history ([overview](overview.md#open)).
- **The smoke test waits fixed times** and depends on the day it runs: it failed on Fridays and Saturdays until
  2026-12-26.
