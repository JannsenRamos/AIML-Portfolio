---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/projects/[slug].astro"]
---

# Surface brief: portfolio site (home + project pages)

Scope: full redesign of `src/pages/index.astro`, `src/pages/projects/[slug].astro`, shared layout and components. Mode: Experience (the work leads). Audience and proof: PRODUCT.md.

Constraints: real numbers only; no autoplay video; Watch demo opens an overlay player (full 21 s, sound, Esc closes, focus trapped); works without the TODO content (experience, certs, email, LinkedIn, resume).

## Direction contract

THESIS: A calm, precise portfolio frame that hands all of its colour to four numbered project covers, like a box set: each project is its own world, the frame never competes. Refuses both the generic white card grid (four equal grey cards) and the loud dev-portfolio costume (dark, neon, mono everywhere).

OWN-WORLD: Near-white ground (#fafaf9 family), black ink, hairline rules, no frame accent colour. Geist for all text, Geist Mono only for numbers, code and measurements. Covers are full-bleed colour fields: 01 ArcSync near-black + diff green, 02 ClearScore saffron + navy, 03 LARF Philippine blue + sun gold, 04 SAVE ledger paper + red ink. Each cover carries one authored SVG emblem (diff lines, calibration curve, a large section sign, ledger rows) and its cover number.

STORY: A recruiter sees who Albert is and what he does in one line, sees four covers with real headline results, plays one demo in place, opens a case study that opens in that project's colours, and leaves with GitHub or contact.

FIRST VIEWPORT: Name and one first-person headline ("I take AI into the field and bring back evidence."), short pitch, GitHub action; the four covers begin inside the first viewport on desktop (top third visible), tall portrait covers in one row of four, each with number, name, headline result, Watch demo and Case study.

FORM: User-pinned direction. seed: none (pinned) — "Box-set covers, The clean frame of 'the usual'", "Mostly polished", "Precise grotesk".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions
- SAVE cover headline: "Fraud decisions priced, not thresholded." with "€3,711 vs €4,615 for the best fixed rule" (decided).
- Demo videos re-cut to cover worlds after the site ships.
