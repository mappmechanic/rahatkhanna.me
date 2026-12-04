# rahatkhanna.me Website

This is the Next.js app for Rahat Khanna's public portfolio and future Personal OS surface. The public positioning is agentic UX, agent reliability, and evals.

## Routes

- `/` - executive AI landing page.
- `/about` - story, timeline, teaching, beliefs, and the North Star.
- `/agentic-ux` - short teaser for agentic UX.
- `/mentoring` - free mentoring. The profile link stays a placeholder.
- `/recognition` - delivered talks, the book, mentoring, and selected public work.
- `/design-system` - noindexed review surface for tokens, components, motion, mission-control UI, and Personal OS patterns.
- `/landing-prototype` - noindexed scroll-scrubbed animated hero prototype.
- `/projects` - sanitized project/case-study index.
- `/projects/agent-observability` - flagship case study for agent evaluation and observability.
- `/writing` - redirects to `/vision#writing`; writing currently lives inside Vision.
- `/speaking` - speaker positioning, topics, and inquiry call to action.
- `/vision` - long-term thesis around agentic UX, evals, and supervision.
- `/north-star` - the product aim, in Rahat's words. Not in the public nav.
- `/contact` - LinkedIn and the VideoLetter signup. No public email address.
- `/os` - redirects to `/vision#rahat-os`; Rahat OS is a future-direction section inside Vision.
- `/ai-multiverse` - legacy route that now redirects to `/vision#rahat-os`; do not add it back to public navigation.

## Key Modules

- `src/lib/site-data.ts` - shared content, navigation, projects, writing, speaking topics, and core positioning.
- `src/components/landing/executive-landing-page.tsx` - homepage experience.
- `src/components/brand/primitives.tsx` - shared content primitives.
- `src/components/brand/space-motion-scene.tsx` - poster/video/reduced-motion hero asset system.
- `src/components/brand/unique-elements.tsx` - non-generic space and trajectory elements.
- `src/components/brand/mission-control-kit.tsx` - interactive mission-control components.
- `src/components/brand/motion-system.tsx` - reusable HUD transitions, card flips, loaders, and reveal patterns.
- `src/components/brand/mission-page.tsx` - reusable page heroes, telemetry strips, mission rails, signal matrices, and command CTAs.
- `src/components/brand/personal-os.tsx` - public/private/agents Personal OS components.
- `public/motion/*` - current generated placeholder motion assets.

## Design Principles

- Premium mission control, not generic AI SaaS.
- Subtle space motifs, not heavy sci-fi decoration.
- Original Iron Man-like responsiveness without copying protected interface designs.
- Fewer plain cards and grids; prefer telemetry panels, orbital surfaces, trajectory bands, mission nodes, diagnostics, and publish gates.
- Animation should clarify state, hierarchy, or progression. It should not overpower the executive story.
- Every public mention of sensitive career work must be sanitized.

## Commands

```bash
bun install
bun run dev
bun run typecheck
bun run lint
bun run build
```

Production preview:

```bash
bunx next start -H 127.0.0.1
```

## Verification Notes

The recent redesign passed typecheck, lint, and production build. The old AI Multiverse API/data surface, Firebase contact API, and legacy landing-page components have been removed from the release branch.

Read the root `docs/` folder before changing the information architecture, design system, Personal OS concept, or AI-agent mission-control direction.
