# AIML-Portfolio

Personal portfolio site: AI Engineer / Forward Deployed Engineer. Built with **Astro + Tailwind CSS v4** and deployed on **Vercel**.

## Develop
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # type-check + static build to dist/
npm run preview  # serve the production build
```

## Where things live
| What | File |
|---|---|
| Name, pitch, links, skills, experience, certifications | `src/data/site.ts` |
| Flagship projects (one Markdown file each) | `src/content/projects/*.md` |
| Blog posts (`draft: true` hides them) | `src/content/blog/*.md` |
| Theme colours and fonts | `src/styles/global.css` (`@theme`) |
| Resume PDF | `public/resume.pdf` |
| Demo loop clips / posters | `public/videos/`, `public/images/` |

### Add a project
Create `src/content/projects/<slug>.md`. The frontmatter schema is in `src/content.config.ts`. Set:
- `loopClip: /videos/<slug>.webm`: a 10–20 s muted preview loop (under ~4 MB) played on the card
- `youtubeId`: the full demo (an unlisted YouTube video is fine), loaded only when clicked
- `liveUrl`: adds a "Live" badge and a demo button

To compress a screen recording into a loop clip:
```bash
ffmpeg -i demo.mp4 -t 15 -vf "scale=1280:-2,fps=24" -an -c:v libvpx-vp9 -crf 40 -b:v 0 public/videos/<slug>.webm
ffmpeg -i demo.mp4 -ss 2 -frames:v 1 public/images/<slug>.jpg   # poster
```

## Content checklist (TODOs)
- [ ] `public/resume.pdf`
- [ ] Experience entries, certifications, LinkedIn and email in `src/data/site.ts`
- [ ] Your role on LARF in `src/content/projects/larf.md`
- [ ] Loop clips and YouTube demos for each project
- [ ] `public/og.png` (1200×630 social preview image)
- [ ] Production domain in `astro.config.mjs` (`site`) and `public/robots.txt`

## Deploy (Vercel)
1. Push to GitHub.
2. In Vercel, use **Add New → Project** and import the repo. Vercel detects the Astro preset (build `npm run build`, output `dist`).
3. Every push gets a preview URL; the production branch deploys to the live site.
4. Optional: enable Web Analytics in the Vercel project settings.
