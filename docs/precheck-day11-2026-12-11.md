# Day 11 pre-check, 11 Dec 2026

Preview branch `relaunch-2026-12` only. Nothing was merged to `main` or deployed to production.

Rendered checks used a local `next start` with `VERCEL_ENV` unset, after the sitemap change. Lighthouse numbers below are that same build. No contrast, alt, focus, tap-target, or video-layout defect needed a code change, so those scores are unchanged.

## Result

| Check | Result |
|---|---|
| Internal links 200 | Pass |
| External links 200 or checked by hand | Pass. Packt is not dead; see below |
| Lighthouse mobile contrast, alt, focus, tap targets, video CLS | Pass. No copy change |
| No form, mailto, or email address in rendered pages | Pass |
| No form or email address in source | Open. The unused VideoLetter component still has a form and `you@example.com` |
| Banned strings on rendered public pages | Pass |
| Banned strings in source | Open. Gated copy and the noindex design system still contain the words. None of that copy renders |
| Bios say Staff Software Engineer at Apple, with a team | Pass |
| Sitemap is launch pages only, apex, lastmod 2026-12-15 | Pass |
| robots and noindex stay off production indexing only when `VERCEL_ENV` is not `production` | Pass |
| OG title, description, and image on each launch page | Pass |

## Packt

The site link is `https://www.packtpub.com/en-us/product/getting-started-with-ionic-9781784390570`.

A normal-UA Chromium load and a Playwright load both stop on Cloudflare. The HTTP status is 403. The visible page title is "Just a moment..." and the heading is "Performing security verification". The book page itself never loaded in the automated browser.

That URL is still the public Packt product page. Search listings for the same address show the book title "Getting Started with Ionic" by Rahat Khanna, ISBN 9781784390570, Packt, January 2016. The link was not replaced.

## Lighthouse mobile

Local `next start`, headless Chrome. Before and after are the same because no page was edited for these scores.

| Path | Performance | Accessibility | SEO | Best practices |
|---|---|---|---|---|
| `/` | 99 | 100 | 66 | 96 |
| `/about` | 100 | 100 | 66 | 93 |
| `/speaking` | 99 | 100 | 69 | 96 |
| `/mentoring` | 100 | 100 | 66 | 96 |
| `/contact` | 100 | 100 | 66 | 96 |

Cumulative layout shift is 0 on all five, including the About video, which sits in a reserved 16:9 frame and does not autoplay. Color contrast, image alt, link names, heading order, and tap-target size all score 1. SEO is low only because `is-crawlable` fails on the required noindex. The best-practices console error on this machine is a 404 for `/_vercel/insights/script.js`, which the Vercel host serves.

## Contact and email

Rendered launch pages have no `<form>`, no `mailto`, and no email address. `/contact` is still the single LinkedIn link.

Source still contains `website/src/components/video-letter-signup.tsx`, including a form and the placeholder `you@example.com`. `showVideoLetter` is false, so that file is not rendered. The API route remains for when a provider is chosen.

## Banned strings

Rendered public pages do not show dashboard or metrics framing, Apple-confidential product names from the Day 10 list, Topmate, Maven, hello@, mailto, or a number inside the speaker bio. The speaker bio says "Staff Software Engineer at Apple". Apple work on the public pages says "with a team".

Source hits that do not render:

| Where | Flag | Renders |
|---|---|---|
| Vision field notes and the Projects principle that say dashboard or metrics | `showVisionDashboardWording` false | No |
| Case-study sentences that say dashboard or metrics, and the hero strip | `showVisionDashboardWording` false and `showCaseStudyMetrics` false | No |
| FrameFoundry | `showFrameFoundry` false | No |
| Vancouver.dev DevTalks | `showVancouverDevTalks` false | No |
| Design system, motion lab, and personal-os components | noindex review route | No on public pages |

## Sitemap and robots

`/sitemap.xml` lists only these apex URLs, each with `lastmod` `2026-12-15`:

- https://rahatkhanna.me
- https://rahatkhanna.me/about
- https://rahatkhanna.me/agentic-ux
- https://rahatkhanna.me/north-star
- https://rahatkhanna.me/recognition
- https://rahatkhanna.me/speaking
- https://rahatkhanna.me/mentoring
- https://rahatkhanna.me/contact
- https://rahatkhanna.me/projects

`/projects` stays because it is in the public nav. `/vision` and `/projects/agent-observability` stay live and are not in this launch sitemap. No preview host appears.

Production indexing is on only when `VERCEL_ENV === "production"`. A preview build sets `VERCEL_ENV` to `preview`, so it takes the other branch.

`website/src/app/layout.tsx` sets robots metadata:

```tsx
const isProduction = process.env.VERCEL_ENV === "production";

robots: isProduction
  ? { index: true, follow: true }
  : { index: false, follow: false, nocache: true },
```

`website/next.config.mjs` adds `X-Robots-Tag: noindex, nofollow` only when that check is false, and returns no such header in production.

`website/src/app/robots.ts` disallows `/` unless `VERCEL_ENV === "production"`. In production it allows `/` and points at `https://rahatkhanna.me/sitemap.xml`.

This local server was not a production build, so it served `Disallow: /`, `<meta name="robots" content="noindex, nofollow, nocache">`, and `X-Robots-Tag: noindex, nofollow`.

## OG and meta

Each launch page has one title, one description, an apex canonical, and an `og:image` that returns 200. Home through contact use the text-only files in `/og/`. `/projects` uses the text-only `/og.png`.

## Open

- The Packt URL still answers automated browsers with Cloudflare, so a scripted 200 is not available. The page was not treated as dead.
- VideoLetter source still contains a form and a placeholder address. It does not render.
- Dashboard and metrics wording remains in source behind flags and on the design system.
- `/vision` is public and is intentionally absent from the launch sitemap.
- Production rollback access is still blocked. This pass did not deploy to production.
- The preview URL requires Vercel sign-in. A share link was not minted.
