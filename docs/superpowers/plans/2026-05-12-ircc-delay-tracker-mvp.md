# IRCC Delay Tracker MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the first deployable Next.js/Supabase MVP for a privacy-first IRCC PR delay tracker with aggregate public insights, login-gated case submission, and admin moderation foundations.

**Architecture:** Next.js App Router renders public, user, and admin surfaces. Pure TypeScript modules own validation, analytics, abuse signals, and audit payload shaping so they can be tested without Supabase. Supabase migrations define the production database, RLS policies, and moderation/audit tables.

**Tech Stack:** Next.js, React, TypeScript, Supabase Auth/Postgres, Zod, Vitest, date-fns, lucide-react, Vercel.

---

## File Structure

- Create `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `vitest.config.ts`: project tooling.
- Create `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`: shell and public dashboard.
- Create `src/app/login/page.tsx`, `src/app/login/sign-in-button.tsx`, `src/app/auth/callback/route.ts`: Google login flow.
- Create `src/app/cases/page.tsx`, `src/app/cases/case-form.tsx`, `src/app/cases/actions.ts`: logged-in case management.
- Create `src/app/admin/page.tsx`: admin moderation foundation.
- Create `src/components/*`: reusable UI for stats, charts, nav, and empty states.
- Create `src/lib/cases/*`: enums, validation, normalization, and date logic.
- Create `src/lib/analytics/*`: aggregate stats and privacy thresholds.
- Create `src/lib/abuse/*`: account/case abuse signals.
- Create `src/lib/audit/*`: audit payload shaping.
- Create `src/lib/supabase/*`: browser/server Supabase clients and auth helpers.
- Create `supabase/migrations/0001_initial_schema.sql`: database schema, indexes, triggers, and RLS.
- Create `src/**/*.test.ts`: focused unit tests for behavior-heavy modules.

## Task 1: Tooling And App Shell

- [ ] **Step 1: Create project tooling files**

Create package scripts for `dev`, `build`, `lint`, `typecheck`, and `test`. Configure TypeScript strict mode and Vitest globals.

- [ ] **Step 2: Install dependencies**

Run: `npm install next react react-dom @supabase/supabase-js @supabase/ssr zod date-fns lucide-react`

Run: `npm install -D typescript @types/node @types/react @types/react-dom eslint eslint-config-next vitest jsdom`

- [ ] **Step 3: Create app shell**

Create the App Router layout, global styles, and a public landing/dashboard route.

- [ ] **Step 4: Verify baseline tooling**

Run: `npm run typecheck`

Expected: TypeScript exits successfully once all files are in place.

## Task 2: Case Validation TDD

- [ ] **Step 1: Write failing validation tests**

Create tests covering rejected sensitive fields, future dates, completed-before-AOR, invalid security/CV entry dates, and valid minimal Express Entry/non-Express Entry cases.

- [ ] **Step 2: Run validation tests and verify RED**

Run: `npm test -- src/lib/cases/case-validation.test.ts`

Expected: fails because the validation module does not exist yet.

- [ ] **Step 3: Implement case schema and validation**

Create enums, Zod schema, date normalization, and `validateCaseInput`.

- [ ] **Step 4: Run validation tests and verify GREEN**

Run: `npm test -- src/lib/cases/case-validation.test.ts`

Expected: all validation tests pass.

## Task 3: Analytics TDD

- [ ] **Step 1: Write failing analytics tests**

Create tests proving public aggregates exclude hidden/deleted records, enforce minimum-count thresholds, compute medians, and group stage/application-type counts.

- [ ] **Step 2: Run analytics tests and verify RED**

Run: `npm test -- src/lib/analytics/public-analytics.test.ts`

Expected: fails because the analytics module does not exist yet.

- [ ] **Step 3: Implement analytics module**

Create `buildPublicAnalytics` with threshold suppression and duration helpers.

- [ ] **Step 4: Run analytics tests and verify GREEN**

Run: `npm test -- src/lib/analytics/public-analytics.test.ts`

Expected: all analytics tests pass.

## Task 4: Abuse And Audit TDD

- [ ] **Step 1: Write failing abuse/audit tests**

Create tests for excessive active case signals, duplicate-looking case signals, repeated edit signals, and sanitized audit metadata.

- [ ] **Step 2: Run tests and verify RED**

Run: `npm test -- src/lib/abuse/abuse-signals.test.ts src/lib/audit/audit-log.test.ts`

Expected: fails because modules do not exist yet.

- [ ] **Step 3: Implement abuse and audit modules**

Create `detectAccountSignals`, `detectDuplicateCaseSignals`, and `buildAuditMetadata`.

- [ ] **Step 4: Run tests and verify GREEN**

Run: `npm test -- src/lib/abuse/abuse-signals.test.ts src/lib/audit/audit-log.test.ts`

Expected: all abuse/audit tests pass.

## Task 5: Supabase Foundation

- [ ] **Step 1: Create database migration**

Create enums, `profiles`, `cases`, `case_events`, `case_audit_log`, and `case_flags`. Add RLS policies for owner access, public aggregate-safe reads through views/functions, and admin moderation access.

- [ ] **Step 2: Create Supabase clients and auth helpers**

Create browser/server clients that no-op safely when environment variables are missing during local scaffold checks.

- [ ] **Step 3: Create auth callback route**

Exchange the Supabase OAuth code for a session and redirect to `/cases`.

## Task 6: User And Admin UI

- [ ] **Step 1: Build public dashboard**

Render aggregate cards, simple charts, privacy-threshold empty states, filters, and disclaimer text.

- [ ] **Step 2: Build login page**

Render Google sign-in and environment-missing setup state.

- [ ] **Step 3: Build case management**

Render user-owned case cards and a validated case form wired to server actions.

- [ ] **Step 4: Build admin moderation foundation**

Render admin-only list, account/case signals, and typed moderation actions for flagging, hiding, restoring, and deleting cases.

## Task 7: Final Verification

- [ ] **Step 1: Run unit tests**

Run: `npm test -- --run`

Expected: all Vitest tests pass.

- [ ] **Step 2: Run typecheck**

Run: `npm run typecheck`

Expected: TypeScript exits successfully.

- [ ] **Step 3: Run lint**

Run: `npm run lint`

Expected: ESLint exits successfully.

- [ ] **Step 4: Run production build**

Run: `npm run build`

Expected: Next.js production build exits successfully.
