---
title: ArcSync
tagline: Ask before you build. Checks a feature against your real code and returns fit, size, and the files it touches.
headline: Specs that match the stack you actually run
audience: Product managers and engineering leads writing feature specs for an existing codebase they don't know line by line.
constraints:
  - Specs must match the repo's real stack — no invented frameworks
  - Arbitrary uploaded repos (ZIP up to 50 MB), 13+ languages
  - Must stay demo-able without cloud credentials (template fallback)
problem: Product specs written by generic AI tools ignore the existing architecture and suggest frameworks the project doesn't use.
stack: [Python, FastAPI, IBM watsonx.ai (Granite), IBM Bob, Hybrid RAG, Vercel]
role: Solo build. Designed the retrieval approach, agent orchestration, backend and deployment.
badges: [IBM Bob Dev Day Hackathon 2026, Live demo]
metrics:
  - { label: Spec generation, value: "< 30 s" }
  - { label: Languages detected, value: "13+" }
  - { label: Status, value: "Live on Vercel" }
repo: https://github.com/JannsenRamos/ArcSync
liveUrl: https://arc-sync-hck305.vercel.app
demoUrl: https://drive.google.com/file/d/1yr_mMG23JpOANmzWqUEiZFYiW9F_p4KW/view?usp=sharing
loopClip: /videos/arcsync-loop.mp4
video: /videos/arcsync.mp4
poster: /images/arcsync.jpg
order: 1
cover:
  number: "01"
  name: "ArcSync"
  line: "8/13 fit · 5 files"
  sub: "A Stripe feature checked against a real Express + MongoDB repo before anyone writes the ticket."
  emblem: "diff"
  bg: "#0e1512"
  fg: "#ecf3ee"
  accent: "#4cc76a"
  muted: "#a9bcae"
---

## Problem
Product managers write feature specs without seeing the codebase, and generic AI assistants make it worse: they suggest SQL for a MongoDB project or Express routes for a Django app. Developers then lose sprint time reconciling the spec with reality.

## Approach
ArcSync reads the **actual repository** before writing anything.

- **Hybrid RAG with architectural weighting**: files are tagged by their role and weighted accordingly (models/schemas 3.0×, routes and auth 2.5×, middleware 2.0×, config 1.8×, services/utils 1.5×). Retrieval therefore favours the files that matter for planning.
- **Domain-aware synonym expansion**: "login" also searches for auth, jwt, oauth, session, token and similar terms. This covers 22 domain categories and 150+ synonyms.
- **Stack grounding**: IBM Bob detects the tech stack from manifests (`package.json`, `requirements.txt`, `pom.xml`), and generation is constrained to that stack.
- **Dynamic complexity scoring** on a Fibonacci scale, based on files impacted, schema changes and security implications.

## Architecture
A **Manager** agent orchestrates a **Context** agent (IBM Bob repository scan), a **Retriever** agent (hybrid RAG) and a **Generator** agent (watsonx.ai Granite). A FastAPI backend serves a React frontend, accepts repo ZIP uploads, and writes every operation to a JSONL audit log. Without watsonx credentials, the spec text falls back to a template, while repo analysis, sizing and file matching still run on the real code.

## Results
- On the bundled Express + MongoDB demo shop, the request "Stripe payments" returns in about 7 seconds: **fits with conditions, 8/13 (about a week)**, with the 5 files it touches and their real endpoints (e.g. `src/routes/orders.js`: `POST /`, `GET /`, `PUT /:id/status`).
- Stack, database and endpoints are detected from code and dependency manifests, not keyword matches. ArcSync's own repo correctly reads *Python/FastAPI, no database*.
- Deployed as a serverless FastAPI app on Vercel and demoed live at the IBM Bob Dev Day Hackathon 2026.
