# Day 10 pre-check, 10 Dec 2026

Preview branch `relaunch-2026-12` only. Nothing was merged to `main` or deployed to production.

Rendered checks ran against a local `next start` of commit `f4b4e3d` with `VERCEL_ENV` unset, so the build is non-production. The Vercel preview for that commit is SSO-protected. Its response still sends `X-Robots-Tag: noindex` before the login redirect.

## Result

| Check | Result |
|---|---|
| VideoLetter hidden; contact is LinkedIn only | Pass |
| No mailto or email address on contact or in the footer | Pass |
| Day 8 gated flags still off | Pass |
| Day 9 mentoring, video, meta, OG | Pass |
| Public routes 200 and internal links 200 | Pass |
| Redirects 301 to `/vision` and www to the apex | Pass |
| Titles, canonicals, OG, Person JSON-LD | Pass |
| noindex on this non-production build and on the preview response | Pass |
| Headshot on `/speaking` is the approved photo | Pass |
| Lighthouse mobile | Pass for performance and accessibility. SEO stays low because of noindex |
| Banned strings on rendered public pages | Pass |
| Banned strings in `website/src` | Open. Gated copy and the noindex design system still contain the words |
| Packt book URL from this checker | Open. The request returned 403 |

## Contact

`/contact` has one link in the page, to `https://www.linkedin.com/in/rahatkh`, with the line "The best way to reach me is LinkedIn. I read every message." There is no form. `showVideoLetter` is false, so the sign-up is absent from the page and from the footer. The footer still links to GitHub and X, which the Day 10 page list allows.

Rendered contact and home HTML have no `mailto` and no email address.

## Day 8 gates

These stay off: award names and "Top", instantPay, FrameFoundry, the family line, the Chamath block, Vancouver.dev DevTalks 2024, Rahat OS, Home sections under the thesis, the March 2 2018 freeCodeCamp article, case-study metrics, and the unsourced Flipkart claims. The headshot stays on `/speaking`. About has no portrait slot. Share images stay text-only.

Agentic UX still shows "Draft definition". Recognition lists the Feb 11 2018 article, the Packt book, and the soft ADPList line, with no award name.

## Day 9

| Item | Result |
|---|---|
| `/mentoring` is free, links to the ADPList profile, and returned 200 from that profile | Pass |
| No Topmate, paid link, "coach", or award wording on mentoring | Pass |
| About embeds `youtube-nocookie.com/embed/2RwvQwjTNhs`, lazy, titled, no `autoplay=1`, caption says some details have changed | Pass |
| Unique title, description, and apex canonical on the eight public pages | Pass |
| Person JSON-LD job title is Staff Software Engineer, works for Apple, image is `https://rahatkhanna.me/headshot.jpg` | Pass |
| OG images are the text-only 1200 by 630 files. Twitter card is `summary_large_image` | Pass |
| `robots.txt` disallows `/` on this non-production build. Sitemap lists the public routes only | Pass |

## Day 10 builder checks

Public routes returned 200: `/`, `/about`, `/agentic-ux`, `/north-star`, `/speaking`, `/recognition`, `/mentoring`, `/contact`, `/projects`, `/projects/agent-observability`, `/vision`.

Internal links found on those pages returned 200. Redirects `/writing`, `/os`, and `/ai-multiverse` are 301 to `/vision`. `www.rahatkhanna.me` is 301 to the apex.

External checks that returned 200: ADPList, the Feb 11 2018 freeCodeCamp article, music.apple.com, apps.apple.com, LinkedIn `/in/rahatkh`, GitHub, X, and the YouTube watch URL.

`/speaking` uses `/headshot.jpg` with alt "Rahat Khanna" and a download link. It does not use the site logo as the portrait.

Lighthouse mobile, local `next start`, headless Chrome:

| Path | Performance | Accessibility | SEO | Best practices |
|---|---|---|---|---|
| `/` | 98 | 100 | 66 | 96 |
| `/about` | 100 | 100 | 66 | 93 |
| `/speaking` | 99 | 100 | 69 | 96 |
| `/mentoring` | 100 | 100 | 66 | 96 |

The SEO failures are `is-crawlable`, from the required noindex. Accessibility had no failing audits. Best-practices console errors on this machine are the local 404 for `/_vercel/insights/script.js`, which the Vercel preview serves. About also logs a YouTube cookie notice from the nocookie embed.

## Banned-string grep

Rendered public pages have none of these: Podcasts Connect, Search Ads, News Ads, Led, Ads, Apple-scale, Career Coach, coach, Open to senior, Staff Engineer without Software, Cloud AI, Wyzr, DelegateX, Delos, instantPay, FrameFoundry, Vancouver.dev, Chamath, Top 1%, Top 10, award, 300+, 100M, 200+, 2M+, 14+, 40+, humanoids, Where the stack goes, Topmate, Maven, hello@, mailto, yehtechnologies, teacher of agent evals, From India Founder to Staff Software Engineer, Lead / Senior UI Engineer, dashboard, metrics.

The short bio has no digits. About still dates Amity as 2008 to 2012 and the Packt book as 2016, and it still names the public "100 Best Albums" title. Those are the kept lines, not scale claims.

## Open

- `website/src` still contains dashboard and metrics wording behind `showVisionDashboardWording`, and on the noindex design-system route. Rendered public pages do not.
- The same source file keeps the off switches for FrameFoundry, Vancouver.dev, and the other gated names. They are not rendered.
- The Packt product URL returned 403 to this checker. The link on the site was not changed.
- Production rollback id and production team access are still blocked. This pass did not deploy to production.
- A shareable preview link was not minted. The deployment URL requires Vercel SSO.
