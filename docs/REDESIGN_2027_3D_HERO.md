# 2027 Redesign Prototype: Interactive 3D Hero

This branch is a clean-slate homepage prototype. It is not approved for merge to `main`.

## Direction

The homepage leads with a full-viewport WebGL sculpture that morphs across Space, Robotics, and Healthcare. Human supervision is a Hold / Approve control on the hero. Below the fold, the page is a visual 2027 short-video strip and a compact proof strip.

## Guardrails

- Public Apple wording stays "Staff Software Engineer at Apple" and "with a team".
- Contact remains LinkedIn only.
- `/vision` stays live and out of `sitemap.xml`.
- VideoLetter stays hidden while `showVideoLetter` is false.
- Planned videos live in `website/content/ledger.json`. A filled `youtubeId` opens `https://www.youtube.com/shorts/${youtubeId}`; otherwise the card opens the YouTube channel.
