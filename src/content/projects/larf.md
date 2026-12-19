---
title: LARF — Legal Adaptive Routing Framework
tagline: Agentic RAG pipeline that answers migrant workers' legal questions asked in Taglish.
headline: Taglish in, cited PH & HK statutes out
audience: Filipino domestic workers in Hong Kong who need to understand their rights, in the language they actually use.
constraints:
  - Informal Taglish / Tagalog input
  - Two jurisdictions with different statutes
  - Wrong legal advice causes real harm, so outputs are audited before display
problem: Filipino migrant workers in Hong Kong ask legal questions informally, in Taglish, and generic chatbots answer with ungrounded or wrong law.
stack: [Python, OpenRouter LLMs, FAISS, BM25, Flask, Agentic pipeline]
role: Pipeline lead in Team 404FoundUs. Led the architecture of all five stages and designed the legal retrieval index and the semantic router.
badges: [Team project, Saint Louis University Baguio]
metrics:
  - { label: Pipeline stages, value: "5" }
  - { label: Jurisdictions, value: "PH + HK" }
  - { label: Retrieval, value: "Hybrid FAISS + BM25" }
repo: https://github.com/JannsenRamos/LARF-Legal-Adaptive-Routing-Framework
loopClip: /videos/larf-loop.mp4
video: /videos/larf.mp4
poster: /images/larf.jpg
order: 3
cover:
  number: "03"
  name: "LARF"
  line: "Taglish in, HK Ord. s.8 out"
  sub: "Cited Philippine and Hong Kong labour law for migrant workers. Team project; I led the pipeline."
  emblem: "section"
  bg: "#0a3a9e"
  fg: "#f6f4ea"
  accent: "#fcd116"
  muted: "#c3cdea"
---

## Problem
Overseas Filipino workers often describe legal problems in mixed Tagalog and English. Formal legal sources are in standard legal English and split across two jurisdictions. A single-shot LLM call mistranslates, picks the wrong law, or hallucinates citations.

## Approach
A five-stage agentic pipeline:
1. **Normalize**: translate Taglish/Tagalog into standard legal English.
2. **Classify & route**: send the query to the right domain and reasoning path (general information vs. complex reasoning).
3. **Retrieve**: hybrid **FAISS (semantic) + BM25 (lexical)** search over Philippine and Hong Kong statute indices.
4. **Generate**: produce a legally grounded answer with specialised LLMs via OpenRouter.
5. **Audit**: check legal answers for safety and unsupported claims before they reach the user, and regenerate up to 3 times if one fails.

## Architecture
A modular Python package with separate classifier, semantic router, retrieval and audit modules, plus a CLI and a Flask web app. MIT-licensed, with documentation and tests.

## Results
- Answers grounded in retrieved statutes instead of model memory. Asked "Tinanggal ako sa trabaho ng walang notice" ("I was fired without notice"), it answered in Tagalog, cited the Hong Kong Employment Ordinance, Section 8 (wages in lieu of notice), and passed the safety audit on the first attempt.
- A modular design: each stage can be evaluated or swapped independently.
