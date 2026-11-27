---
type: state
status: current
origin: ai-derived
verified: 2026-11-17
sources:
  - src/lib/site.ts
  - src/lib/pages.ts
  - src/routes/sitemap.xml/+server.ts
  - wrangler.jsonc
  - src/app.html
  - src/lib/consent.ts
  - src/routes/llms.txt/+server.ts
---

# State — what is actually built

What runs today, as checked against the code. The plan says what is intended; this file says what is true.

## Working

- Static build of every route (`src/routes/+layout.ts` sets `prerender` and `trailingSlash`), deployed as Cloudflare Workers static assets from `build/` (`wrangler.jsonc`).
- Pages: home, services, work (index and case studies), insights (index and articles), regions, about, contact.
- Eight case studies in `src/lib/pages.ts`. Four use the animated diagrams in `src/lib/viz/`. The other four use `src/lib/components/CaseMedia.svelte`: compass (demo GIF), qr-field-operations (three-slide screenshot slider), ai-invoice-inbox (a 2.4 MB, 72-second MP4 with a title-card poster; the source is `E:\portfolio\invoice-inbox-demo.mp4`, copied with `-movflags +faststart` so it starts playing before it has fully downloaded) and ai-document-intake (a 4 MB MP4 walkthrough with a dashboard poster, played muted and looped only while on screen, never autoplayed under reduced motion; source and re-encode in the sibling project, see `docs/compass/MAP.md`).
- Diagram and slider controls hold their position between steps: every caption, chip set or stage panel is laid in one grid cell, sized to the largest.
- Compass v0.3.1 lints the store in CI (`.github/workflows/compass.yml`) and in the local pre-commit hook.
- Google Analytics: the Google tag (container `GTM-PBM9D9F7`) loads unconditionally from `src/app.html`, after an inline Consent Mode v2 default (everything denied). `src/lib/components/CookieBanner.svelte` grants `analytics_storage` only on Accept; ad consent stays denied. The choice lives in localStorage under the key in `src/lib/consent.ts`, which the inline script in `src/app.html` also reads. The footer's Cookie settings link reopens the banner. `/privacy/` explains it.
- The sitemap is generated at build time by `src/routes/sitemap.xml/+server.ts` from `src/lib/pages.ts`.
- `/llms.txt` (the plain-text summary for AI assistants) is generated at build time by `src/routes/llms.txt/+server.ts` from `src/lib/content.ts` and `src/lib/pages.ts`. Only its opening summary paragraph is written in that file. There is no static copy; do not add one to `static/`.
- Booking: `BOOKING_URL` in `src/lib/site.ts` points to a free Google Calendar appointment schedule (20-minute discovery call, owned by the edward@edwardbatt.com Google account). Every "Book a call" button opens it in a new tab; the mailto fallback in `bookingHref` is used only if the URL is emptied.

## Partially built


## Not built — described but absent

## Confirmed problems

- `README.md` still says the domain is repeated in a static sitemap file. That file no longer exists: the sitemap is generated, so only `static/robots.txt` repeats the domain.
- `legacy/` and `_to_delete/` hold retired components from earlier versions of the site. Nothing imports them; do not build on them.

## Waiting on Edward

- Review the draft wording of `src/routes/privacy/+page.svelte`. It is not legal sign-off.

## In flight right now
