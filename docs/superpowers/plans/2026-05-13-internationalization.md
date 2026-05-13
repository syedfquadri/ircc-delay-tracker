# Internationalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add English, Canadian French, and Simplified Chinese localization to the IRCC Delay Tracker.

**Architecture:** Use locale-prefixed App Router routes at `/en`, `/fr`, and `/zh`. Keep stable database enum values in English-coded form, but render labels through typed dictionaries. Keep `/auth/callback` unprefixed and pass a safe locale-prefixed `next` path through OAuth.

**Tech Stack:** Next.js App Router, React, TypeScript, Supabase Auth, Vitest.

---

## File Structure

- Create `src/lib/i18n/locales.ts`: supported locales, default locale, locale guards, locale normalization, and path helpers.
- Create `src/lib/i18n/dictionaries.ts`: typed dictionaries for English, Canadian French, and Simplified Chinese.
- Create `src/lib/i18n/i18n.test.ts`: tests for locale guards, localized paths, safe callback paths, dictionary coverage, and enum labels.
- Move `src/app/layout.tsx` to `src/app/[locale]/layout.tsx`: localized metadata, `html lang`, header links, and language switcher.
- Move `src/app/page.tsx` to `src/app/[locale]/page.tsx`: localized home page.
- Move `src/app/login/page.tsx` to `src/app/[locale]/login/page.tsx`: localized login page.
- Move `src/app/login/sign-in-button.tsx` to `src/app/[locale]/login/sign-in-button.tsx`: localized OAuth button and callback `next`.
- Move `src/app/cases/page.tsx` to `src/app/[locale]/cases/page.tsx`: localized case page and enum labels.
- Move `src/app/cases/case-form.tsx` to `src/app/[locale]/cases/case-form.tsx`: localized form labels/options/messages.
- Move `src/app/cases/actions.ts` to `src/app/[locale]/cases/actions.ts`: locale-aware server action responses and locale-aware revalidation.
- Move `src/app/admin/page.tsx` to `src/app/[locale]/admin/page.tsx`: localized admin page and enum labels.
- Move `src/app/admin/actions.ts` to `src/app/[locale]/admin/actions.ts`: locale-aware revalidation.
- Modify `src/app/auth/callback/route.ts`: safe locale default and path-only `next` allowlist.
- Modify `src/components/bar-list.tsx`: accept pre-localized labels instead of title-casing enum codes.
- Add root redirects in `src/app/page.tsx`, `src/app/login/page.tsx`, `src/app/cases/page.tsx`, and `src/app/admin/page.tsx`.
- Update `README.md` and `DEPLOYMENT.md` with localized route notes.

## Task 1: I18n Core And Tests

- [ ] **Step 1: Write failing i18n tests**

Create `src/lib/i18n/i18n.test.ts` with tests for supported locales, default locale, localized paths, safe callback next paths, dictionary availability, and required enum label coverage.

- [ ] **Step 2: Run tests to verify RED**

Run:

```bash
npm test -- src/lib/i18n/i18n.test.ts
```

Expected: fails because `src/lib/i18n/locales.ts` and `src/lib/i18n/dictionaries.ts` do not exist.

- [ ] **Step 3: Implement i18n helpers and dictionaries**

Create:

- `src/lib/i18n/locales.ts`
- `src/lib/i18n/dictionaries.ts`

Include locales `en`, `fr`, and `zh`, default `en`, path helper `localizedPath(locale, path)`, safe callback helper `safeLocalizedNextPath(value)`, and dictionary keys for every visible page.

- [ ] **Step 4: Run tests to verify GREEN**

Run:

```bash
npm test -- src/lib/i18n/i18n.test.ts
```

Expected: the i18n tests pass.

## Task 2: Locale-Prefixed Routing

- [ ] **Step 1: Move app routes under `[locale]`**

Move the user-facing pages and route-local components under `src/app/[locale]/`.

- [ ] **Step 2: Add root redirects**

Create root compatibility pages that redirect `/`, `/login`, `/cases`, and `/admin` to the default English locale.

- [ ] **Step 3: Localize layout and navigation**

Use the dictionary in `src/app/[locale]/layout.tsx`; set `<html lang={locale}>`, localize metadata/nav labels, and add a language switcher.

- [ ] **Step 4: Verify route build behavior**

Run:

```bash
npm run typecheck
```

Expected: no route typing or import errors.

## Task 3: Localize Pages And Forms

- [ ] **Step 1: Localize home page**

Replace hardcoded home page strings with dictionary values and translated enum/chart labels.

- [ ] **Step 2: Localize login**

Pass localized strings and locale to the sign-in button. The OAuth redirect must be `/auth/callback?next=/${locale}/cases`.

- [ ] **Step 3: Localize cases and case form**

Render localized empty states, headings, options, validation action messages, pending text, and enum labels. Keep submitted form values as stable Supabase enum codes.

- [ ] **Step 4: Localize admin page**

Render localized auth/permission states, headings, table labels, button labels, and enum labels. Keep moderation form values as stable Supabase enum codes.

## Task 4: Auth Callback And Revalidation

- [ ] **Step 1: Make callback redirects safe**

Update `src/app/auth/callback/route.ts` so external URLs are rejected and missing/invalid `next` defaults to `/${defaultLocale}/cases`.

- [ ] **Step 2: Make revalidation locale-aware**

When user/admin server actions mutate cases, revalidate all localized home/cases/admin paths that can show the changed data.

- [ ] **Step 3: Run focused checks**

Run:

```bash
npm test -- src/lib/i18n/i18n.test.ts
npm run typecheck
```

Expected: tests and typecheck pass.

## Task 5: Documentation And Final Verification

- [ ] **Step 1: Update docs**

Update `README.md` and `DEPLOYMENT.md` to mention `/en`, `/fr`, `/zh`, and the Supabase redirect URLs needed for localized routes.

- [ ] **Step 2: Run full verification**

Run:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Expected: all commands exit successfully.

