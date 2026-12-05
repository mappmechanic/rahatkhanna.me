# Data Needed From Rahat

Do not invent these details. Ask Rahat and wait for explicit answers or files before publishing them.

## Speaker Profile

- Preferred speaker headshot. The repo, `main`, and https://rahatkhanna.me do not include a photograph. `/speaking` shows the plain RK monogram at `/headshot-placeholder.png` while `showHeadshot` is true. Do not point the portrait at `/apple-touch-icon.png`. Replace it by setting `headshotSrc.confirmed` to a real photo path.
- Confirm whether the Hybrid Mobile App Talk should use the same URL as the AngularJS Talk or a separate YouTube link.
- Preferred talk formats: keynote, panel, workshop, fireside chat, university talk.
- Target events or communities Rahat wants to prioritize.
- Any confirmed or past speaking invitations.

## Case Studies

- Public-safe outcomes for Agent Observability & Evaluation.
- Which details can be said about Apple/internal AI work without exposing confidential information.
- Public links or screenshots that can be shown for Apple Music, Apple Music Classical, the 100 Best Albums site, apps.apple.com, or Flipkart. The uncleared podcasts product stays off. Do not name the fintech payments startup or the early web business.
- Exact metrics Rahat is comfortable publishing beyond the resume claims.
- Any case-study boundaries: what must never be said.

## Thought Leadership

- Rahat's preferred first-person stance: more technical, more executive, or more personal.
- Any diagrams, frameworks, or terminology Rahat wants to own publicly.
- Long-form essay topics Rahat wants published first.
- Whether writing should include personal stories now or wait for the Journey page.

## Journey Page

- The life-story URL already on the previous site is embedded on `/about`: `https://www.youtube.com/watch?v=2RwvQwjTNhs`. Do not add `/journey` from that embed.
- Which parts of the life story are public, private, or off-limits. The caption already says some details have changed since it was recorded.

## Brand Assets

- Preferred profile photo or portrait direction.
- Any existing logos, monograms, or personal marks to preserve.
- Licensed WOFF2 font files if Rahat wants the Space Grotesk, Manrope, and IBM Plex Mono roles to render exactly without Google Fonts.
- Preferred Open Graph image direction for social sharing.

## Contact And Conversion

- Do not publish an email address. Messages go through LinkedIn. VideoLetter stays preview-only until Rahat picks a provider.
- The external booking link stays hidden. Do not add a paid course link.
- Newsletter stays off. Contact is LinkedIn, plus the VideoLetter signup. No public email address.
- freeCodeCamp articles are wired to the public pages dated Feb 11, 2018 and Mar 2, 2018. The Packt article (Jun 12, 2016) has no URL, so it is not linked. Change either in `website/src/content/pending.ts`.
- Apple dates stay off the site until Rahat picks one start year. 2017 and May 2020 still conflict.
- The Apple Music 100 Best Albums line stays, without a link. Set `bestAlbumsUrl.confirmed` when the public URL is accepted.
- The ADPList profile URL is the found mentor page. It is linked, and still easy to replace in `pending.ts`. The visible line stays the soft mentoring sentence.
