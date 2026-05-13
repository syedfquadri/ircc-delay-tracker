# IRCC Delay Tracker

Free, open-source, privacy-first community tracker for PR cases delayed around CV, additional verification, enhanced security, PNP, or related background/security review.

The public app shows aggregate insights only. Logged-in users can submit and maintain their own cases. Planned member-only views will show alias-based timelines without exposing emails or sensitive identifiers. Admins can moderate row-level submissions.

This project is free to use, MIT-licensed, not affiliated with IRCC, and does not provide legal or immigration advice.

This repo currently contains the web app. A future mobile app is planned as a separate client that can reuse the same Supabase backend and product model.

## Languages

The app uses locale-prefixed routes:

- `/en` for English
- `/fr` for Canadian French, using Canada/Quebec-appropriate wording where it differs from France French
- `/zh` for Simplified Chinese

Unprefixed paths such as `/`, `/login`, `/cases`, and `/admin` redirect to English by default.

## Stack

- Next.js App Router
- React
- TypeScript
- Supabase Auth and Postgres
- Vercel
- Vitest
- ESLint

## Trust Model

- Public visitors see aggregate insights only.
- Logged-in member timelines are planned to be alias-based and login-gated.
- Emails stay private to admins for moderation.
- Sensitive identifiers are not collected.
- Private notes stay private to the owner and admins.
- Optional member-visible notes should be moderated before broader use.
- Supabase row-level security, audit logs, moderation statuses, and optional Turnstile/rate limits are the main security controls.

## Local Setup

Install dependencies:

```bash
npm install
```

Create `.env.local`:

```text
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase anon key>
SUPABASE_SERVICE_ROLE_KEY=<supabase service role key>
```

Optional Turnstile values:

```text
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<cloudflare turnstile site key>
TURNSTILE_SECRET_KEY=<cloudflare turnstile secret key>
```

Do not set `TURNSTILE_SECRET_KEY` until the UI submits a Turnstile token. If it is set, case submissions require Turnstile verification.

Start the app:

```bash
npm run dev
```

Open:

```text
http://localhost:3000/en
```

## Database

Apply the Supabase migration in:

```text
supabase/migrations/0001_initial_schema.sql
```

The migration creates the app tables, enum types, indexes, triggers, and row-level security policies.

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full Vercel and Supabase deployment steps.

See [ROADMAP.md](./ROADMAP.md) for planned web and mobile follow-up work.

Short version:

1. Create a Supabase project.
2. Run `supabase/migrations/0001_initial_schema.sql`.
3. Enable Google sign-in in Supabase Auth.
4. Import the repo into Vercel.
5. Add the required Supabase environment variables.
6. Deploy.
7. Promote your signed-in profile to admin with SQL.

The Supabase OAuth callback remains unlocalized at `/auth/callback`; the app passes a locale-prefixed `next` path after sign-in.

## Verification

Before deploying changes, run:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```
