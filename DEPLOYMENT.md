# Deployment Guide

This app is a Next.js App Router project designed to run on Vercel with a hosted Supabase project for Auth and Postgres.

The user-facing routes are localized:

- `/en`
- `/fr`
- `/zh`

Unprefixed routes redirect to `/en` by default. French copy is Canadian French for the Canada-focused audience.

## Prerequisites

- A Supabase project
- A Vercel account
- Google OAuth credentials for Supabase Auth
- The app pushed to a Git remote that Vercel can import

## 1. Create The Supabase Database

Create a hosted Supabase project, then apply the migration in:

```text
supabase/migrations/0001_initial_schema.sql
```

The simplest path is to open the Supabase SQL Editor, paste the migration contents, and run it once.

The migration creates:

- `profiles`
- `cases`
- `case_events`
- `case_audit_log`
- `case_flags`
- enum types, indexes, triggers, and row-level security policies

## 2. Configure Google Sign-In

Create OAuth credentials in Google Cloud, then add this authorized redirect URI:

```text
https://<your-supabase-project-ref>.supabase.co/auth/v1/callback
```

In Supabase, enable Google as an auth provider and enter the Google OAuth client ID and secret.

In Supabase Auth URL settings, configure:

```text
Site URL: https://<your-vercel-domain>/en
Redirect URL: https://<your-vercel-domain>/auth/callback
```

For local development, also allow:

```text
http://localhost:3000/auth/callback
http://localhost:3000/en
```

## 3. Push The App To Git

If the repo does not have a remote yet, add one and push the current branch:

```bash
git remote add origin git@github.com:<you>/ircc-delay-tracker.git
git push -u origin feature/mvp
```

Use your actual Git host and repository path.

## 4. Import The Project In Vercel

Import the Git repository in Vercel.

Use the standard Next.js settings:

```text
Framework preset: Next.js
Install command: npm install
Build command: npm run build
Output directory: Next.js default
Root directory: .
```

Use Node.js 22 if Vercel asks for a runtime version.

## 5. Set Vercel Environment Variables

Required:

```text
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<supabase anon key>
SUPABASE_SERVICE_ROLE_KEY=<supabase service role key>
```

Optional future Turnstile variables:

```text
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<cloudflare turnstile site key>
TURNSTILE_SECRET_KEY=<cloudflare turnstile secret key>
```

Do not set `TURNSTILE_SECRET_KEY` for the first deployment unless the form renders a Turnstile widget. The server action enforces Turnstile when `TURNSTILE_SECRET_KEY` is present, but the current case form does not submit a Turnstile token yet.

Do not set `TURNSTILE_BYPASS_SECRET` in production. It is reserved for local or development use only.

## 6. Deploy

Trigger a Vercel deployment after the environment variables are set.

After deployment, test:

- `/` redirects to `/en`
- `/en`, `/fr`, and `/zh` render public aggregate insights
- `/en/login` starts Google sign-in
- `/auth/callback` completes the Supabase session exchange
- `/en/cases` requires sign-in and allows case submission
- `/en/admin` requires an admin profile

## 7. Make An Account Admin

Sign in once through the deployed app so Supabase creates your `profiles` row.

Then run this in the Supabase SQL Editor:

```sql
update public.profiles
set role = 'admin'
where email = 'your-email@example.com';
```

Open `/en/admin` after signing in again.

## 8. Pre-Deployment Verification

Run these commands before deploying changes:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Expected result: all commands exit successfully.
