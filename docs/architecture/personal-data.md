---
data:
  - id: "CPA-PD-1"
    name: "Account"
    category: "e-mail address, password hash, MFA factors, sessions; or the Google account identity"
    purpose: "sign the parent in"
    subjects: ["the two parents"]
    recipients: ["Supabase, as the host of the project"]
    retention_target: "until the parent deletes the account"
    protection: ["Supabase Auth", "optional TOTP MFA", "only the password's hash is kept"]
    source: "the parent, at sign-up"
  - id: "CPA-PD-2"
    name: "Family data"
    category: "the parents' profiles (name, phone, address, contact e-mail), items and their threads, the calendar of stays and activities, requests and their reasons"
    purpose: "let the two parents decide and plan together"
    subjects: ["the two parents", "the child"]
    recipients: ["Supabase, as the host of the project"]
    retention_target: "until both parents delete the family space; nothing is kept after"
    protection: ["row-level security: only the family's two parents read it", "aal2 required when MFA is on", "no client write policy on any table"]
    source: "the parents"
  - id: "CPA-PD-3"
    name: "The child's record"
    category: "data about a child, including health data (special category): doctors, allergies, therapy, school, sizes, and the log of who changed what"
    purpose: "keep the standing facts about the child at hand for both parents"
    subjects: ["the child"]
    recipients: ["Supabase, as the host of the project"]
    retention_target: "until both parents delete the family space"
    protection: ["row-level security", "the change log is written by a trigger, not by the app", "a notification e-mail names the changed field, never its value"]
    source: "the parents"
  - id: "CPA-PD-4"
    name: "Documents"
    category: "files the parents upload: certificates, medical findings, receipts, scans; may hold health data"
    purpose: "one place for the documents both parents need"
    subjects: ["the child", "the two parents", "anyone named in a document"]
    recipients: ["Supabase, as the host of the project"]
    retention_target: "until both parents agree to delete a document for good, or delete the family space"
    protection: ["private bucket", "signed links valid for 10 minutes", "photos are redrawn before upload, which drops location and device data"]
    source: "the parents"
  - id: "CPA-PD-5"
    name: "Notification e-mails"
    category: "the recipient's e-mail address, a title and a short text about a change"
    purpose: "tell the other parent that something waits for them"
    subjects: ["the two parents"]
    recipients: ["Supabase, as the host of the project", "Resend, which delivers the e-mail"]
    retention_target: "the queue row lives with the family space; what Resend keeps is not set by this app"
    protection: ["record values never go into an e-mail", "the sender accepts only calls with the service-role key"]
    source: "database triggers"
---
# Personal data

The app keeps the data of one family: two parents and one child, including data about the child's health. Each
copy of the app has its own Supabase project, and the person who runs that copy is the one responsible for it; the
parents see what is kept on the public page `/privatnost/` (`src/pages/privatnost.astro`). Who can read what, and
how it is protected, is in [crosscutting.md](crosscutting.md#security-and-privacy); export and deletion are in
[privacy](../product/features/privacy.md). The repository itself holds no real person's data: the demo uses a
neutral child, and that is a rule in [AGENTS.md](../../AGENTS.md).

Not checked: what Supabase and Resend keep on their side (logs, backups, delivered e-mails), and for how long.
