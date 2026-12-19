# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Recruiters and hiring managers at international AI companies and startups hiring remotely for **AI Engineer** and **Forward Deployed Engineer** roles. They skim many portfolios quickly, usually on a laptop, and decide in under a minute whether to open a case study or reach out. Secondary: engineers on the hiring loop who open the code and check whether the claims hold.

## Product Purpose
A personal portfolio for Albert Jannsen Ramos (based in the Philippines) that gets him interviews. Success: a recruiter remembers one sharp thing about him, watches at least one demo, and clicks through to a case study, GitHub or contact.

## Positioning
**Ships to the field.** He takes a messy real-world problem (labour law for Filipino migrant workers, card fraud, credit risk, specs that ignore the real codebase) and delivers a working AI system that runs, with evidence that it works. The Philippine base is a plus for global remote work, not a footnote.

## Operating Context
Visitors arrive from a CV, LinkedIn or a job application link. They scan the home page, maybe play a demo, then open one case study. Hiring engineers follow the GitHub links. Static site (Astro + Tailwind), deployed to Vercel.

## Capabilities and Constraints
- Exactly four flagship projects: ArcSync, ClearScore, LARF, SAVE Engine. Third-party repos and stubs are excluded.
- Each project has a 21 s demo video with sound (`public/videos/<slug>.mp4`) and a poster (`public/images/<slug>.jpg`). The home cards do not autoplay video; a "Watch demo" button opens an overlay player.
- Content lives in `src/content/projects/*.md` and `src/data/site.ts` (values starting `TODO` are hidden).
- Undecided: experience entries, certifications, contact email, LinkedIn URL, resume PDF and social preview image are not provided yet. The site must look complete without them.
- v1 is static, with no chatbot.

## Brand Commitments
- Name on site: Albert Jannsen Ramos (short: Albert Ramos). Role line: AI Engineer & Forward Deployed Engineer.
- Voice: first person, direct, plain sentences; a little dry humour is allowed.
- Each project has its own world (colour, motif, type accent drawn from what it does) inside one calm shared site frame.

## Evidence on Hand
Real numbers only, all from the projects themselves:
- **ArcSync:** live at arc-sync-hck305.vercel.app; IBM Bob Dev Day Hackathon 2026; spec in under 30 s; 13+ languages detected; demo: "Stripe on an Express + MongoDB app → fits with conditions · 8/13 · 5 files". The spec prose is template-based (no watsonx call in the live app); never claim it is LLM output.
- **ClearScore:** ROC-AUC 0.777; calibration error 0.308 → 0.004; Brier 0.181 → 0.067; 61.5k held-out; no gender or marital status (test-enforced); demo applicant is fictional.
- **LARF:** team project (Team 404FoundUs, Saint Louis University Baguio); Albert was pipeline lead (architecture of all five stages, retrieval index, semantic router); PH + HK labour law; one real run answers in Tagalog citing HK Employment Ordinance s.8.
- **SAVE Engine:** 92,575 held-out real transactions (ULB, 115 frauds); cost policy €3,711 vs €4,615 for the best fixed rule; cheaper in 89% of bootstrap resamples (the 95% interval includes zero, so never claim a bare percentage saving); LightGBM PR-AUC 0.79 vs 0.59; the trade-off is more step-ups (540 vs 219 genuine customers).
- No testimonials, employers, press or photos on hand. Do not invent any.

## Product Principles
1. Show the work, then the claim: every headline number is real and traceable to the project.
2. Honest about limits: label fictional, sped-up or uncertain results instead of hiding them.
3. A recruiter gets the point in 30 seconds; an engineer can verify it in 5 minutes.
4. Each project feels like its own world; the site frame stays calm so the work leads.

## Accessibility & Inclusion
WCAG AA contrast; full keyboard use (the video overlay traps focus and closes with Esc); respect prefers-reduced-motion; videos have controls and never autoplay with sound.
