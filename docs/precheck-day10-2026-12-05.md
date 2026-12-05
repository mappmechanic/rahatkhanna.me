# Day 10 pre-check, 5 Dec 2026

Checked on branch `relaunch-2026-12` against a local `next start` with `VERCEL_ENV` unset, so this is a non-production build. Nothing here was deployed, and `main` was not changed.

## Result

| Check | Result |
|---|---|
| Banned strings | Pass on rendered public pages. Source still holds the gated sentences, and the noindex design system still uses the words |
| Internal links and redirects | Pass |
| Titles, meta, OG, JSON-LD, canonical, noindex | Pass |
| Headshot is a real photo | Fail. The speaking page shows an RK monogram, not a photograph |
| Lighthouse mobile, `/` and `/about` | Performance and accessibility pass. SEO is 66 because this build is noindex |
| Topmate hidden, no paid Maven or Topmate links | Pass |
| Copy fixes from the same pass | Pass |

## Banned strings

The first pass searched `website/src` and text files under `website/public`. This rerun searched the rendered HTML of the public pages, with scripts and styles removed: `/`, `/about`, `/agentic-ux`, `/north-star`, `/speaking`, `/recognition`, `/mentoring`, `/contact`, `/projects`, `/projects/agent-observability`, and `/vision`.

| String | Rendered public pages |
|---|---|
| `Podcasts Connect` | No matches |
| `Ads` | No matches |
| `Led` | No matches |
| `Apple-scale` | No matches |
| `Career Coach` | No matches |
| dashboard or metrics | No matches. The sentences stay in source behind `showVisionDashboardWording`, which is off |
| A number tied to Apple work | The public product name "100 Best Albums" is still on About, Projects, Recognition, and profile copy. Content strategy keeps that line. No scale counts such as team size were found |

Where the wording went:

- Vision field notes and the Vision hero strip stay behind `showVisionDashboardWording`.
- Projects drops the principle "Evaluation is the executive dashboard for autonomous work." while the flag is off. The other three principles stay.
- The agent-observability case study keeps the same sections. Headings and sentences that used those words are replaced with neutral lines while the flag is off, and the original lines return when it is on.
- `/design-system` still uses the words. That route is noindex, and this pass left it alone.

`mailto:` and `hello@` are absent from `website/src`.

## Links and redirects

Every internal link found on the public pages returned 200: `/`, `/about`, `/agentic-ux`, `/contact`, `/landing-prototype`, `/mentoring`, `/north-star`, `/projects`, `/projects/agent-observability`, `/recognition`, `/speaking`, `/vision`, `/headshot-placeholder.png`, and the existing icon files.

`website/next.config.mjs` sends these with `statusCode: 301`:

- `/writing` and `/writing/:path*` to `/vision`
- `/os` and `/os/:path*` to `/vision`
- `/ai-multiverse` and `/ai-multiverse/:path*` to `/vision`
- host `www.rahatkhanna.me` to `https://rahatkhanna.me` on the same path

The local server returned 301 for each of those, including `www` requests for `/about`, `/speaking`, and `/mentoring`.

## Titles, meta, and indexing

Each listed page has one title, one description, an apex canonical, one Open Graph image, a Twitter `summary_large_image`, and `noindex, nofollow, nocache`. `X-Robots-Tag` is `noindex, nofollow`. `robots.txt` is `Disallow: /`.

| Path | Title | Canonical | Image |
|---|---|---|---|
| `/` | Agent reliability, evals, and the UX of trust \| Agentic UX Builder | https://rahatkhanna.me | `/og/home.png` |
| `/about` | About \| Rahat Khanna | https://rahatkhanna.me/about | `/og/about.png` |
| `/agentic-ux` | Agentic UX \| Rahat Khanna | https://rahatkhanna.me/agentic-ux | `/og/agentic-ux.png` |
| `/north-star` | North Star \| Rahat Khanna | https://rahatkhanna.me/north-star | `/og/north-star.png` |
| `/speaking` | Speaking \| Rahat Khanna | https://rahatkhanna.me/speaking | `/og/speaking.png` |
| `/recognition` | Recognition \| Rahat Khanna | https://rahatkhanna.me/recognition | `/og/recognition.png` |
| `/mentoring` | Mentoring \| Rahat Khanna | https://rahatkhanna.me/mentoring | `/og/mentoring.png` |
| `/contact` | Contact \| Rahat Khanna | https://rahatkhanna.me/contact | `/og/contact.png` |

Home emits one Person JSON-LD record: Rahat Khanna, Staff Software Engineer, works for Apple, with the LinkedIn, GitHub, ADPList, X, and YouTube profile URLs. Other public routes still use `/og.png`.

## Headshot

No photograph of Rahat is in `website/public`, on `origin/main`, in git history, or on https://rahatkhanna.me. Those surfaces use the rocket mark. `/speaking` does not use `/apple-touch-icon.png` as the portrait. It uses `/headshot-placeholder.png`, a plain "RK" monogram drawn for this pass, through `next/image` with alt "Rahat Khanna". `showHeadshot` in `pending.ts` is true so the monogram is visible. Set it to false to hide the portrait. Set `headshotSrc.confirmed` when a real photo is supplied. About does not render a portrait.

An ADPList profile image exists on that site. It is not used by rahatkhanna.me, so it was not copied.

## Lighthouse mobile

`npx lighthouse@12` against local `next start`, headless Chrome, mobile.

| Path | Performance | Accessibility | SEO |
|---|---|---|---|
| `/` | 99 | 100 | 66 |
| `/about` | 100 | 100 | 66 |

The only SEO audit below a perfect score is `is-crawlable`. That is the non-production `noindex` rule, so it was left in place. The footer safety line was `text-slate-500` at 12px (contrast 4.13). It is now `text-slate-400` (contrast about 7.7). After that change, the color-contrast audit passes and accessibility is 100 on both pages.

## Topmate and paid links

No Topmate or Maven links in `website/src` or `website/public` text. Mentoring links only to the ADPList profile and to LinkedIn.

## Copy checks from this pass

| Change | Rendered result |
|---|---|
| `showLiveCommentArticle` off | Recognition, Home, and Vision keep the Feb 11, 2018 graph article and omit the Mar 2, 2018 live-comment article |
| About timeline | The Flipkart entry reads "Flipkart", with no job title |
| Founder and CTO years | `careerArc` and `profileHighlights` no longer use 2008–2012. About still dates Amity as 2008 to 2012 |
| Speaking topic 5 | Title stays "Builder and teacher story". The body is "For community and career venues only." |
| Agentic UX | The definition has a visible "Draft definition" label |
| `showHomeBelowThesis` off | Home keeps the hero, the thesis, "What I build", and the closing call to action. Arc, profile, speaking, writing, and impact are hidden |
| `showVisionDashboardWording` off | Vision, Projects, and the agent-observability case study hide dashboard and metrics wording. Neutral lines replace the case-study sentences that the page still needs |
| `showRahatOs` off | The Rahat OS block and its hero link are hidden |

## Life-story video

`/about` embeds `https://www.youtube-nocookie.com/embed/2RwvQwjTNhs` in a responsive 16:9 frame with `loading="lazy"`. The caption says some details have changed since it was recorded. The id is the one the previous site used in `08fe0ac` (homepage player) and `6472df2` (career video modal). YouTube titles it "How AI Created My Life Story" on the channel Unleashing Potential with Rahat Khanna. It is not on the current `main` pages. `/journey` was not added.

## What this pass did not do

- No production deploy.
- No commit to `main`, and no pull request.
- No real photograph, because none is in the repo or on the live site.
- SEO was not raised by removing `noindex`.
- The noindex design system still uses dashboard and metrics wording.
