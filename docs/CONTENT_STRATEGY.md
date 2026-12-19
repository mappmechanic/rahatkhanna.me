# Content Strategy

The site should speak to senior AI decision-makers while still leaving a path for young technologists to feel inspired. The tone should be ambitious, precise, and useful.

## Positioning

Primary line:

> Agent reliability, evals, and the UX of trust.

Support this with:

- Agentic UX.
- Agent reliability.
- Evaluation.
- Supervision and human oversight.
- Large-scale web platform experience, stated without unsourced numbers.

Do not publish job-search goals. Public pages stay on agentic UX, agent reliability, and evals. `/north-star` states the product aim.

## Route Intent

`/`

- Fast executive credibility.
- Clear thesis.
- Career arc.
- What Rahat builds.
- Speaking, writing, impact, and contact.
- On the `redesign-2027-prototype` preview branch only: Hybrid + Social Hub with a live supervision lens, autonomy dial, and living proof ledger. Keep `/vision` live and out of `sitemap.xml`. Do not merge the prototype until Rahat chooses the direction.

`/design-system`

- Internal/review artifact.
- Demonstrates reusable design language, animation, mission-control components, and Personal OS concepts.

`/landing-prototype`

- Prototype route for scroll-scrubbed hero and generated motion assets.
- Should remain separate until the homepage animation is production-ready.

`/projects`

- Sanitized case studies.
- Lead with agent observability and evaluation.
- Avoid confidential details.

`/writing`

- Redirects to `/vision#writing`.
- Writing should live inside Vision until there is enough published material to justify a standalone public tab.
- Topics should connect engineering depth to market and human impact.

`/speaking`

- Speaker bio, talk topics, abstracts, and inquiry call to action.
- Make conference organizers confident that Rahat has a clear point of view.

`/vision`

- Long-term thesis: agentic UX, evals, and supervision.
- Should be concrete, not vague futurism.
- Links to `/north-star` for the product aim.

`/about`

- First-person story, the existing 2024 life-story video (`2RwvQwjTNhs`, embedded with a caption that some details have changed since it was recorded), timeline, teaching, beliefs, and the North Star.
- Unknown years and scenes use the defaults in `website/src/content/pending.ts`. Nothing on the page waits in brackets.

`/agentic-ux`

- Short teaser: the definition is labeled "Draft definition", plus four one-line pillars. The bridge story stays hidden until Rahat writes it.

`/mentoring`

- Free mentoring only. The booking link is the ADPList profile in `website/src/content/pending.ts`.
- LinkedIn stays as the other way to reach Rahat. No public email.

`/recognition`

- Delivered items only: the book, the freeCodeCamp articles, past talks, and ADPList mentoring, plus a selected-work block for the cleared public examples.
- No upcoming items, no award names, and no counts. The 100 Best Albums line stays, without a link, until a URL is set in `pending.ts`.

`/north-star`

- The product aim, in Rahat's words. Same copy as the About block. Not a nav item.

`/contact`

- LinkedIn is the only way to reach Rahat on this page. The line is "The best way to reach me is LinkedIn. I read every message." No public email address.
- VideoLetter stays hidden on the page and in the footer while `showVideoLetter` is false.

`/os`

- Redirects to `/vision#rahat-os`.
- Rahat OS should be framed as a future direction inside Vision, not as a top-level product claim until the real system exists.
- The public/private/agents model must preserve a hard privacy boundary.

`/ai-multiverse`

- Retired from external navigation.
- Redirects to `/vision#rahat-os` so old links do not expose the outdated AI-tools experience.

`/journey`

- Add only when Rahat provides the actual personal life-story YouTube video.

## Voice

Use:

- Clear executive language.
- Specific technical nouns.
- First-person conviction when it helps.
- Calm ambition.
- Systems metaphors when they clarify the work.

Avoid:

- Empty visionary language.
- Too much career-coach framing.
- Overexplaining the UI.
- Claims that imply confidential shipped work.
- Treating the site like a generic personal brand funnel.

## Thought Leadership Pillars

Public pages stay on agentic UX, agent reliability, and evals. `/north-star` is the product aim.

AI agents:

- Reliability.
- Observability.
- Evaluation.
- Runtime governance.
- Human escalation.
- Enterprise adoption.

Agentic UX:

- Show the work.
- Ask at the right moment.
- Verify the end state, not the reply.
- Reliability is a UX property.

Human potential:

- Learning in public.
- Inspiring young technologists.
- Building from personal experience.
- Making advanced systems feel reachable.

## Public Safety Rules

- Sanitize Apple/internal work.
- Do not expose private personal data.
- Do not imply endorsements from employers, labs, or conferences unless verified.
- Keep unreleased agent/OS capabilities framed as vision or prototype until they exist.
