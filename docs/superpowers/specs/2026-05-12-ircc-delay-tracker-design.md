# IRCC Delay Tracker Design

## Product Shape

Build a privacy-first IRCC PR delay tracker for people stuck around CV, additional verification, or enhanced security. The MVP supports both Express Entry and non-Express Entry cases. It starts from a clean slate: the WhatsApp export and Google Sheet are reference context only, not seed data.

Public visitors see aggregate insights only. The public app does not expose aliases, emails, notes, row-level records, or individual timelines.

Logged-in users sign in with Google, choose an alias, and manage their own case records. One account can submit multiple cases, because family and representative scenarios are common.

Admins can see full row-level submissions for moderation and cleanup. Admins can review the Google account identity, alias, notes, audit history, and suspicious multi-case patterns.

The product must include a clear disclaimer that it is an unofficial community tracker, not IRCC, and not legal or immigration advice.

## Market Positioning

The App Store product "IRCC Tracker Canada" is a broad mobile tracker for official IRCC processing times, estimated completion dates, personal milestones, Express Entry draws, and immigration news. It is free with in-app purchases and advertises no-account usage.

This MVP should not compete by copying that broad official-processing-time utility. The stronger wedge is narrower and more community-specific:

- focus on PR cases stuck in CV, additional verification, and enhanced security
- use self-reported real timelines instead of only official processing-time tables
- publish aggregate community insights only, with privacy thresholds
- support admin moderation and audit trails so the dataset can stay credible
- launch as a low-cost web app that WhatsApp/community members can use immediately

The public positioning should be: "unofficial aggregate tracker for delayed PR verification cases," not "general IRCC tracker."

## Data Minimization

The app must not collect high-risk identifiers that are unnecessary for aggregate tracking:

- UCI
- application number
- passport number
- full legal name
- date of birth
- address
- uploaded IRCC documents

The app may collect coarse metadata only when it helps aggregate analysis:

- application type
- PR stream or category
- inland or outland
- country of residence
- visa office
- AOR month/date
- milestone dates
- current stage
- security/CV-related status
- optional private note visible to the owner and admins

## Stack

Use Next.js, Supabase, and Vercel for the MVP. This is not the absolute cheapest long-term stack, but it is the cheapest practical path that keeps auth, database, admin tooling, and deployment simple. Keep the schema portable enough to move later if costs become an issue.

Use Supabase Auth with Google sign-in. Use Supabase Postgres with row-level security. Use Vercel for hosting. Add Cloudflare Turnstile to case submission/update actions when configured; development can support a bypass only through server-side environment settings.

## Core Data Model

`profiles`

- `id`: UUID, same as Supabase auth user ID
- `email`: internal-only email copied from auth metadata for admin review
- `alias`: public-style handle, visible only to owner/admin in the MVP
- `role`: `user` or `admin`
- `status`: `active`, `suspended`, or `deleted`
- timestamps

`cases`

- owner user ID
- application type: `express_entry` or `non_express_entry`
- PR stream/category
- inland/outland
- country of residence
- visa office
- AOR date
- biometrics date
- medical date
- PAL date
- PPR date
- COPR date
- current stage
- security/CV status
- date entered security/CV stage
- last IRCC update date
- completed date
- private note
- moderation status: `active`, `hidden`, `flagged`, or `deleted`
- timestamps

`case_events`

- flexible timeline milestone records linked to a case
- event type
- event date
- optional note

`case_audit_log`

- records create, update, delete, restore, hide, flag, and admin actions
- stores actor user ID, target case ID, action, timestamp, and metadata snapshot

`case_flags`

- records user/admin/system flags
- supports suspicious, duplicate, spam, low-quality, and abuse categories
- stores status and resolution notes

## Public Insights

The public dashboard reads only active, non-hidden, non-deleted cases. It shows:

- total approved case count
- cases by current stage
- Express Entry vs non-Express Entry split
- median days since AOR
- median days in security/CV-related stage when known
- completed-case duration distributions
- monthly activity/movement trends
- filters for application type, stream, inland/outland, country, visa office, and AOR month

Filtered views must use minimum-count thresholds before showing stats. If a filter produces too few records, the UI shows an insufficient-data message instead of the chart/stat.

## User Flow

First visit:

1. User opens the public dashboard.
2. User clicks sign in.
3. User signs in with Google through Supabase Auth.
4. User creates or confirms an alias.
5. User creates one or more case records.

Returning user:

1. User signs in.
2. User sees their own submitted cases.
3. User edits, completes, hides, or deletes their own cases.
4. Their changes write audit log entries.

Admin:

1. Admin signs in.
2. Admin opens the moderation dashboard.
3. Admin reviews full submissions, aliases, account emails, flags, case counts, and audit trail.
4. Admin flags, hides, restores, deletes, or annotates records.

## Abuse Controls

Use layered controls instead of relying on one mechanism:

- Google login required for submission
- Turnstile verification on create/update actions when configured
- server-side rate limits by account and IP-derived key
- maximum active cases per account before admin review is recommended
- audit log for all case changes
- admin-visible duplicate signals across account, dates, stream, status, and notes
- moderation statuses to exclude bad data from public analytics

## Error Handling

Client forms must show field-level validation errors for missing or invalid dates, unsupported enum values, and inconsistent timelines. Date fields cannot be in the future. Completed dates cannot be before AOR dates. Security/CV entry dates cannot be before AOR dates.

API/server actions must return structured errors with stable codes. Authentication failures redirect to sign in. Authorization failures return a safe forbidden message. Turnstile failures tell the user to retry without exposing implementation details.

Public analytics must degrade gracefully: if there is insufficient data or a query fails, show an empty-state message and keep the rest of the page usable.

## Testing

Use TDD for behavior-heavy modules:

- case validation
- analytics aggregation and minimum-count suppression
- abuse detection signals
- authorization helper behavior
- audit log input shaping

Use smoke/build verification for the Next.js app:

- typecheck
- lint
- unit tests
- production build

## Deployment

Deploy to Vercel. Use Supabase hosted project for Auth and Postgres. Environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `TURNSTILE_BYPASS_SECRET` for local/dev only

The MVP can launch on free tiers. Expect to upgrade Supabase first if the project needs production backups, no auto-pausing, or higher limits.
