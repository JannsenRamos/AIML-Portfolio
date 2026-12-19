# Handoff: AIML-Portfolio (state as of 2026-12-19)

Recruiter-facing portfolio for an **AI Engineer / Forward Deployed Engineer** role. Only the 4 flagship projects appear; each has a short demo video.

## Site
- Astro 7 + Tailwind v4 + `@tailwindcss/typography`, static output, light minimal theme (Source Serif 4 headings, Inter body, one blue accent `#1d4ed8`).
- `npm run dev` (http://localhost:4321) · `npm run build` (type-check + build; currently 0 errors).
- Content:
  - Personal info, skills, experience, certifications: `src/data/site.ts`. Values starting with `TODO` are hidden on the site.
  - Projects: `src/content/projects/*.md`, schema in `src/content.config.ts` (`headline`, `audience`, `constraints`, `metrics`, `loopClip`, `poster`, …).
  - Resume links appear only when `public/resume.pdf` exists.
- Design follows the Impeccable craft rules (installed in `.claude/skills/impeccable`):
  - no small labels above headings
  - SVG icons (`src/components/Icon.astro`)
  - one motion moment (the hero)
- Committed and deployed from `main` (see Open work 6).

## Demo videos (made with /brag → brag-slim)
All four share series frame v3 (2026-12-19): each video wears its project's cover world from the site (cover colours, number, emblem SVG lifted from the built page, Geist type), 21.0 s, 120 BPM, hook → reveal (emblem + name) → real product captures → outro with real numbers. The shared code is `composition/assets/series.js` and `series.css` in each run; `CFG.theme` holds the cover values. Earlier runs (142412, 213710) keep the previous look.

| Project | Status | Source output |
|---|---|---|
| ArcSync | ✅ series re-cut of the v2 captures (app unchanged) | `C:\Users\Lenovo\Desktop\ArcSync\brag-output-2026-12-19-223715\` |
| ClearScore | ✅ re-rendered after the retrain (11.10% · Medium · REVIEW; no protected attributes) | `..\ClearScore\brag-output-2026-12-19-223715\` |
| LARF | ✅ made from one real live run (about 90 s, shown sped up and labelled) | `..\LARF-Legal-Adaptive-Routing-Framework\brag-output-2026-12-19-223715\` |
| SAVE Engine | ✅ made from the rebuilt app (Decide + Replay pages, real held-out ULB data); the old `brag-output\` is the retired Streamlit cut | `..\Adaptive-Risk-Engine-for-Money-Transactions\brag-output-2026-12-19-223715\` |

- Web versions live in `public/videos/<slug>-loop.mp4|webm`, `public/videos/<slug>.mp4` (with sound) and `public/images/<slug>.jpg`. Cards use `loopClip` (the `-loop.mp4`); project pages show the full `<slug>.mp4` with controls through `video`.
- Use the H.264 `.mp4` files on the site, not the `.webm`: Edge reports VP9 support but fails to decode these VP9 files (MEDIA_ERR_DECODE), so nothing played in Edge (found 2026-12-19).
- Pipeline (each run's `work/` keeps the scripts):
  - `capture.mjs` drives the real app with Playwright. Copy it into this repo root temporarily so it can resolve playwright (same for `render.mjs`).
  - `composition/index.html` exposes `window.seek(t)`. `render.mjs` renders the frames and encodes with FFmpeg 9.1, which is installed via winget under `%LOCALAPPDATA%\Microsoft\WinGet\Packages\Gyan.FFmpeg...\bin` and is not on PATH; pass it as `FFMPEG=`.
  - `audio.py audio.json audio.wav` synthesizes the soundtrack (numpy/scipy).
  - `finish.sh <run-dir> <poster-t> <slug>` picks the poster, bakes it into frame 0, and writes the web versions into `public/`.
- Running the apps for capture:
  - ClearScore: `.venv\Scripts\python -m streamlit run streamlit_demo.py`
  - LARF: `.venv\Scripts\python -m flask --app WEB run --host 127.0.0.1 --port 5220`. WEB.py's own `__main__` binds 0.0.0.0 with debug on, so don't use it. One query costs a few cents of OpenRouter credit.
  - SAVE: `powershell -ExecutionPolicy Bypass -File .\run.ps1 -Port 8010` (it picks `C:\Python314\python.exe`, which has the packages). The Replay page's range input can be set from Playwright to capture any point in the test period.

## Open work (in order)
1. **SAVE Engine:** video and `save-engine.md` redone on 2026-12-19 from the rebuilt app. The saving over the best fixed rule (€3,711 vs €4,615) has a 95% interval that includes zero, so copy says "cheaper in 89% of bootstrap resamples", never a bare percentage. Its README still describes the old Streamlit simulator below the new run section; cleaning that up is the user's call.
2. **Commit the work in the sibling repos** (all uncommitted): ClearScore's retrain, LARF's eval scripts, and the brag folders if you want them tracked.
3. **Small ClearScore bugs seen while capturing:** the explanation text prints OCCUPATION_TYPE as "0.1174 (decreases default risk)" without the minus sign, and on the SHAP chart the "-0.1174" label runs into the axis label.
4. **Site:**
   - Play the full videos with sound on case-study pages (the page has no slot for a self-hosted full video yet).
   - Re-run `.claude/skills/impeccable/scripts/impeccable detect --json <url>` and `/impeccable doctor`.
5. **Your content:** `public/resume.pdf`, experience, certifications, `public/og.png` (1200×630). Email and LinkedIn are in `src/data/site.ts`.
6. **Deployed:** public repo github.com/JannsenRamos/AIML-Portfolio (branch `main`), Vercel free Hobby plan, auto-deploys on every push to `main`. Address: https://jannsenramos.vercel.app (also aiml-portfolio-beige.vercel.app). `site` in `astro.config.mjs` and `public/robots.txt` must match the address. The project is not visible to the Vercel connector, so domain changes happen in the Vercel dashboard.

## Decisions already made
- ArcSync stays **without watsonx**. The live spec text is template-based, and the case study says so. Videos show only the repo-grounded output (stack, decision stamp, size, files).
- v1 is static, with no chatbot.
- Third-party repos (ml-intern, career-ops) and stubs are excluded.
- Demo videos use only real captures and real numbers. Anything sped up or fictional is labelled on screen ("Real run · sped up", "fictional applicant").
- LARF credit: pipeline lead in Team 404FoundUs (architecture of all five stages, the retrieval index and the semantic router).
- Streamlit apps get a light polish plus a live deploy (Streamlit Community Cloud) rather than a frontend rewrite.
