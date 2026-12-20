# 2027 Hybrid + Social Hub prototype

This note records Pass 1 through Pass 23 of the 2027 redesign on branch `redesign-2027-prototype`. It is a preview, not a `main` release.

## What the preview homepage does

The homepage on this branch is the Hybrid + Social Hub:

1. Hero: humans direct, supervise, and verify AI agents.
2. Live supervision lens, defaulting to Agentic UX, then Robotics, Healthcare, and Space Exploration.
3. Human escalation gate with waiting, held, and override states, plus a provenance diff. Hold is the primary action.
4. Autonomy dial from L0 Human-Led through L3 Physical-Digital Loop.
5. Living proof ledger backed by `website/content/ledger.json`, with LinkedIn, X, and YouTube as outbound channels.

## Public anchors

- RFC-01 Agent Change Provenance Standard, labeled Proposed RFC.
- TALK-01 Leaders After Hours with CNCF Dallas on Wednesday, January 27, 2027, labeled Live Q&A. Event page: `https://luma.com/ra19jyyy`.
- LAB-01 vibe-manufacturing builder note from December 18, 2026, labeled Lab Note. No result is claimed yet.
- MODEL-01 Forward-Deployed Agent Rollout Contract, labeled Operating-model draft.

Planned 2027 short-video slots sit in a compact series strip. They are not published videos.

## Boundaries

- Bio wording stays "Staff Software Engineer at Apple". Team work stays "with a team".
- Contact stays LinkedIn: `https://www.linkedin.com/in/rahatkh`.
- Existing routes stay live. `/vision` stays out of the sitemap.
- Space exploration, robotics, and healthcare remain directions. Gate scenarios are illustrative patterns, not shipped deployments.
- About and Speaking stay one click away from the track record and ledger footer.
- Pass 3 keeps gate state per lens, adds radiogroup keyboard navigation, 44px tap targets, and external-link affordances.
- Pass 4 adds lens-to-ledger jumps, Healthcare clinician sign-off labeling, brighter secondary text, reduced-motion-safe controls, and homepage metadata aligned to the new H1.
- Pass 5 locks homepage title, description, and the space override line.
- Pass 6 keeps that copy locked and tightens selected/hover states, 360px layout, 44px tap targets, and homepage client weight by rendering the static hero and contact CTA on the server.
- Pass 7 keeps copy locked and tightens keyboard radiogroup wrapping, control border contrast, tablet stacking at 1024px, and 44px header tap targets.
- Pass 8 keeps copy locked and lands ledger jumps on the filtered results, keeps Executive View / Failure Mode card height stable, and gives Healthcare and Space filtered views a composed planned-slot layout.
- Pass 9 keeps copy locked and adds a skip link, landmark labels, sticky-header scroll padding, and short-landscape / 200% reflow spacing.
- Pass 10 keeps copy locked and adds forced-colors selected/focus states, plus 320px and WCAG 1.4.12 text-spacing reflow checks.
- Pass 11 keeps copy locked and syncs inspect/provenance ARIA, keeps rapid lens and dial keyboard focus aligned, announces ledger filter counts, and moves focus to the filtered ledger after a proof jump.
- Pass 12 keeps copy locked and makes the sticky header occupy layout space so `#main-content` and other hash targets land clear of the header across Chromium, Firefox, and WebKit.
- Pass 13 keeps copy locked and caps the open mobile menu to the viewport so the sticky header stays pinned on short landscape screens.
- Pass 14 keeps copy locked and adds safe-area padding for the header, menu, skip link, and footer, and closes the mobile menu when the viewport reaches desktop width.
- Pass 15 keeps copy locked and adds mobile-menu keyboard focus, Escape close, and a no-JavaScript header navigation fallback.
- Pass 16 keeps copy locked and adds an ink-friendly print stylesheet so the prototype pages print without a sticky header covering content.
- Pass 17 keeps copy locked and aligns share-card metadata, adds a branded not-found page, and strengthens contrast only when `prefers-contrast: more` is set.
- Pass 18 keeps copy locked and aligns canonical URLs, JSON-LD, and browser manifest chrome with the existing dark brand palette.
- Pass 19 keeps copy locked and closes provenance when Return to waiting restores the gate, so the inspect control matches the waiting state.
- Pass 20 keeps copy locked and sharpens gate-state borders, dial progression, and the ledger arrival highlight after a proof jump.
- Pass 21 keeps copy locked and turns the ledger Executive View / Failure Mode control into a high-contrast segmented switch with a mode accent on the card body.
- Pass 22 keeps copy locked, places the L0–L3 readout directly under the dial controls, and aligns Domain lens / Cross-read active radios with the same high-contrast selected state.
- Pass 23 keeps copy locked and presents the planned 2027 short-video slots as equal-height ember-accent cards that can open a Shorts URL when a `youtubeId` is later added.
