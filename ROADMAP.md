# Roadmap

## Current Focus: Web MVP

The current product is a web app built with Next.js, Supabase, and Vercel.

Near-term web priorities:

- Launch the localized web MVP at `/en`, `/fr`, and `/zh`.
- Keep public analytics aggregate-only with minimum-count privacy thresholds.
- Add a logged-in member timeline table with aliases and row-level milestone dates.
- Split notes into private owner/admin notes and optional moderated member-visible notes.
- Add structured PNP fields, including PNP Express Entry vs non-Express Entry, province, and stream.
- Add email/password sign-up and sign-in alongside Google login.
- Improve admin moderation workflows as real submissions arrive.
- Add Cloudflare Turnstile UI before enabling Turnstile secrets in production.
- Add clearer data export and backup procedures before the dataset becomes important.

## Future: Mobile App

A mobile app is planned for a later phase. It should be treated as a separate client, not a rewrite of the product.

Recommended mobile direction:

- Reuse the same Supabase Auth and Postgres backend.
- Keep the same privacy model: aggregate-only public pages, login-gated alias timelines, and no sensitive identifiers.
- Start with case viewing, case submission/editing, and aggregate insights.
- Keep admin moderation on the web app first unless mobile admin workflows become necessary.
- Share validation rules, enum labels, and translation copy where practical.

Likely stack options:

- React Native with Expo for fastest iteration from the current React/TypeScript codebase.
- Native iOS/Android only if the app later needs platform-specific functionality that justifies the cost.

## Future: Community Forum Or Chat

A Reddit-like discussion area is possible after the core tracker and moderation model are stable.

Recommended direction:

- Start with case-linked discussion threads visible to logged-in members.
- Use aliases only; never expose account emails publicly.
- Add report, hide, lock, and admin moderation flows before launch.
- Keep private notes separate from public/member-visible comments.
- Consider topic channels such as PNP, Express Entry, security screening, CV requests, PAL/PPR/COPR updates, and visa offices.
- Add rate limits and Turnstile before allowing broad posting.

## Not Planned For MVP

- Uploading IRCC documents.
- Collecting UCI, application numbers, passport details, full legal names, dates of birth, or addresses.
- Public internet browsing of individual case timelines.
- Replacing official IRCC processing-time information.
