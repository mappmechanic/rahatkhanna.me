# Agent Memory

This document is the continuity layer for future agents working on `rahatkhanna.me`. Read it before changing design, content, routes, or architecture.

## Product North Star

The site is becoming Rahat OS: a public executive presence today, and eventually a public/private personal operating system with AI agents mission control.

The public website should make one idea unmistakable:

> Agent reliability, evals, and the UX of trust.

The public label is Agentic UX Builder: Staff Software Engineer at Apple, founder and CTO before that. `/north-star` states the product aim in Rahat's words. The feeling should be premium and strategic, not cosplay sci-fi.

## Primary Outcomes

- Make Rahat credible for leading AI agent conference invitations.
- Publish a long-term vision that can become industry thought leadership.
- Inspire young technologists through a story of ambition, resilience, and useful building.
- Grow from portfolio into an extensible Personal OS.

## Audience

- AI founders and executive teams.
- Premier AI labs and research/product organizations.
- Conference organizers and technical communities.
- Senior engineering leaders evaluating credibility.
- Young technologists looking for a path into ambitious technical work.

## Major Decisions Already Made

- The site is no longer coaching-first. It is AI executive-first.
- The design direction is mission control plus subtle space, not generic AI SaaS.
- The "Iron Man-like" request means cinematic, responsive, high-signal HUD patterns. Do not copy protected Marvel/IP-specific visual designs.
- Cards and grids should not dominate. Use telemetry surfaces, orbital clusters, trajectory bands, diagnostic panes, flip states, loaders, scanlines, and mission nodes.
- The website should later support public/private modes and AI agents dashboards.
- The YouTube tutorial shared in planning is only a production technique reference. Do not embed that tutorial on the site.
- The life-story video already used on the previous site is embedded on `/about`: YouTube `2RwvQwjTNhs` (`https://www.youtube.com/watch?v=2RwvQwjTNhs`), privacy-enhanced and lazy-loaded. The caption says some details have changed since it was recorded. Do not create `/journey`.
- AI Multiverse is retired from the external navigation. The legacy `/ai-multiverse` route redirects to `/vision#rahat-os`.
- Public pages should use the mission-page system: page heroes, telemetry strips, signal matrices, mission rails, command CTAs, HUD previews, and Personal OS surfaces.
- Do not put design-system showcases, implementation notes, fake live telemetry, or component-demo language on external-facing pages. Keep those inside `/design-system` or `/landing-prototype`.
- `/design-system` and `/landing-prototype` are intentionally noindexed review/prototype routes.
- `Writing` and `OS` are no longer top-level public nav tabs. Writing belongs inside `/vision#writing`; Rahat OS belongs inside `/vision#rahat-os` as a future direction, not a standalone public product claim.
- Real public profile highlights should stay visible: founder and CTO of a fintech payments startup, Genpact, Flipkart, Apple platforms, AI agent infrastructure, and mentorship. Do not name the fintech company or the early web business.
- Keep sensitive work sanitized. Public Apple wording is limited to "Staff Software Engineer at Apple" and work "with a team". No uncleared product names, team names, scale slogans, or internal dates that sources do not agree on.
- Do not publish job-search goals, unsourced numbers, paid booking links, family imagery, or a public email address.
- Reach Rahat on LinkedIn. `showVideoLetter` is off, so the sign-up is hidden on `/contact` and in the footer. The contact line is "The best way to reach me is LinkedIn. I read every message." The form can return when `showVideoLetter` is true and `VIDEOLETTER_PROVIDER` is set.
- LinkedIn is `https://www.linkedin.com/in/rahatkh`.
- `/contact` is the header and footer contact path. `/design-system` and `/landing-prototype` stay noindexed and out of the nav.
- The root title is "Rahat Khanna — Human-Supervised AI Agents & Agentic UX". Preview and local builds send noindex. Production indexing uses the apex host.
- Home keeps the locked H1 "I design how humans direct, supervise, and verify AI agents." The homepage is Direction A, Obsidian Gallery: a real-model 3D hero with Space, Robotics, and Healthcare, plus Hold/Approve supervision lighting.
- ADPList copy stays "Mentor on ADPList, helping engineers move into ML/AI roles." The profile URL is `https://adplist.org/mentors/rahat-khanna-mappmechanic`. No award wording. Mentoring is free only.
- The Mar 2, 2018 freeCodeCamp live-comment article is off via `showLiveCommentArticle`. The Feb 11, 2018 graph article stays.
- Home sections under the thesis (arc, profile, speaking, writing, impact) are off via `showHomeBelowThesis`.
- Dashboard and metrics wording on Vision, Projects, and the agent-observability case study is off via `showVisionDashboardWording`. The noindex design system still uses those words. The Rahat OS block is off via `showRahatOs`.
- The speaker portrait is the approved photo at `website/public/headshot.jpg` (`headshotSrc.confirmed`). Alt text is "Rahat Khanna", and the download link points at that file. The unused RK monogram stays at `website/public/headshot-placeholder.png` as the fallback. About has no portrait slot. Share images in `website/public/og/` stay text-only. Person JSON-LD `image` is the headshot.
- `showFlipkartUnsourcedClaims` is off. The projects card then titles Flipkart without "Post-Order Systems" and without "India's largest ecommerce platform".
- `showCaseStudyMetrics` is off. The agent-observability hero does not show a metric strip or stand-in stats.
- Unconfirmed facts and ship-if-silent defaults live in `website/src/content/pending.ts`. Set `confirmed` on an item to replace its default. Hidden sections are boolean flags in that file.
- Do not print a year on the AI line. The public line is "I've been building with AI agents."
- The default social image is `website/public/og.png`. The same draft is saved at `docs/og-draft.png`. Home, about, agentic UX, north star, speaking, recognition, mentoring, and contact each use a text-only image in `website/public/og/`.
- Vancouver.dev DevTalks stays off About, Speaking, and Recognition until Rahat confirms it was a public talk Apple approved.
- The hackathon paragraph, the 8090 question, and the family line stay off until Rahat approves each one.
- The old AI Multiverse API/data surface and old Firebase contact API were removed from the release branch.

## Current Implementation Map

App root: `website/`

Release gate:

- `docs/PRE_RELEASE_AUDIT.md` - critique, blockers, and enhancement plan before merging this redesign to `main`.
- `docs/RAHAT_DATA_NEEDED.md` - facts/assets Rahat must provide before future agents publish them.

Core routes:

- `/` - Obsidian Gallery homepage with the locked headline, domain pills, Hold/Approve, and the 2027 short-video series.
- `/about` - story, timeline, teaching, beliefs, and the North Star.
- `/agentic-ux` - short teaser. The bridge story stays a placeholder.
- `/mentoring` - free mentoring only. No paid booking link and no public email.
- `/recognition` - delivered talks, the book, mentoring, and selected public work.
- `/north-star` - the product aim, in Rahat's words. Not a nav item.
- `/design-system` - design-system review artifact and component lab.
- `/landing-prototype` - animated hero prototype.
- `/projects` - sanitized case-study index.
- `/projects/agent-observability` - flagship sanitized case study.
- `/writing` - redirects to `/vision#writing`.
- `/speaking` - speaking page.
- `/vision` - long-term thesis page.
- `/os` - redirects to `/vision#rahat-os`.

Shared code:

- `website/src/content/pending.ts` - unconfirmed URLs and ship-if-silent defaults.
- `website/src/lib/site-data.ts` - navigation and core content.
- `website/src/lib/seo.ts` - titles, descriptions, canonicals, and the default share image.
- `website/src/components/brand/primitives.tsx` - reusable surfaces and text primitives.
- `website/src/components/brand/space-motion-scene.tsx` - poster/video/reduced-motion hero system.
- `website/src/components/brand/unique-elements.tsx` - constellation, ribbon, and trajectory components.
- `website/src/components/brand/mission-control-kit.tsx` - interactive mission-control system.
- `website/src/components/brand/motion-system.tsx` - reusable motion variants, flip cards, loaders, and transitions.
- `website/src/components/brand/mission-page.tsx` - reusable page heroes, telemetry strips, mission rails, signal matrices, and command CTAs.
- `website/src/components/brand/personal-os.tsx` - future Personal OS components.
- `website/src/components/landing/obsidian-landing-page.tsx` - homepage.
- `website/src/components/landing/obsidian-hero-stage.ts` - client-only Three.js hero with licensed GLB models.
- `website/content/ledger.json` - short-video series cards. `youtubeId: null` links to the YouTube channel.
- `website/public/models/` - AmazingHand, Parker Solar Probe, Allen Brain Atlas, and studio HDRI.

## Design Rules

- Use Space Grotesk for display, Manrope for body, and IBM Plex Mono for telemetry.
- Keep the palette deep, precise, and varied. Avoid a one-note blue/purple gradient look.
- Use icons, telemetry labels, scanning states, and compact controls instead of text-heavy explanations.
- Use motion to show state, trust, progression, handoff, and system readiness.
- Support reduced-motion users and low-power devices.
- Avoid visible instructional copy about the UI itself. The interface should demonstrate the system.

## Content Rules

- Lead with systems credibility, not job-seeking language.
- Say "AI agents", "reliability", "observability", "evaluation", "guardrails", "enterprise-ready", and "mission-grade autonomy" when relevant.
- Avoid vague futurism. Tie vision to real engineering constraints and operating patterns.
- Keep the writing clear enough for executives and deep enough for technical leaders.
- Do not overclaim shipped confidential work.

## Personal OS Boundary

The future OS has three surfaces:

- Public: portfolio, writing, speaking, public progress, selected dashboards.
- Private: life dashboard, goals, calendar, health, notes, decision logs, finances, learning, and personal telemetry.
- Agents: task queues, evaluation traces, research agents, writing agents, build agents, observability, guardrails, and publish gates.

Private data must never leak into public pages. Future work should add authentication, redaction, audit trails, and explicit publish approvals before connecting real personal data.

## Generated Assets

The current motion assets in `website/public/motion/` are placeholders that prove the pipeline. They can later be replaced with a richer generated transition video.

Never commit:

- API keys.
- Prompt secrets.
- Private raw life data.
- Proprietary work artifacts.
- Unredacted generated intermediates.

## Verification

Run these from `website/` after code changes:

```bash
bun run typecheck
bun run lint
bun run build
```

The previous legacy lint-warning files were removed with the retired landing page and AI Multiverse data surface.

## Working Style For Future Agents

- Read the docs before editing.
- Preserve the product thesis unless Rahat explicitly changes it.
- Make changes in phases: design system, prototype, landing page, full site, OS extensions.
- Keep reusable components in `src/components/brand/`.
- Update these docs when a major design, product, architecture, or content decision changes.
