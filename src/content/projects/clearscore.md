---
title: ClearScore
tagline: Calibrated credit-risk scoring with plain-English explanations for every decision.
headline: Calibration error 0.308 → 0.004
audience: Credit officers and risk teams who must approve or decline applicants and justify each decision to them.
constraints:
  - Output must be a true probability, not just a ranking score
  - Every decision explainable in plain English
  - Imbalanced data (8.1% default rate)
  - "A worse model must not ship: quality is gated in tests"
problem: Lenders need default probabilities they can trust and explain — not just a black-box score.
stack: [Python, LightGBM, scikit-learn, SHAP, FastAPI, Streamlit, pytest]
role: Solo build. Feature engineering, training and calibration, explainability, API, UI and tests.
metrics:
  - { label: ROC-AUC (held-out), value: "0.777" }
  - { label: Calibration error (ECE), value: "0.308 → 0.004" }
  - { label: Brier score, value: "0.181 → 0.067" }
repo: https://github.com/JannsenRamos/ClearScore
loopClip: /videos/clearscore-loop.mp4
video: /videos/clearscore.mp4
poster: /images/clearscore.jpg
order: 2
cover:
  number: "02"
  name: "ClearScore"
  line: "0.308 → 0.004"
  sub: "Calibration error after the fix. ROC-AUC 0.777 on 61.5k held-out applicants."
  emblem: "calibration"
  bg: "#f2b705"
  fg: "#14213d"
  accent: "#14213d"
  muted: "#3f4558"
---

## Problem
Credit decisions have to be both **accurate** and **explainable**. A raw gradient-boosting score is not a probability, and a loan officer can't act on a number they can't justify to the applicant.

## Approach
- Trained **LightGBM** on the Home Credit Default Risk data (application, bureau and previous-application tables), with feature engineering shared between training and inference.
- Applied **sigmoid (Platt) calibration**, so the output can be read as a real default probability.
- Mapped probabilities to **four risk tiers** (Low / Medium / High / Very High) using an F1-validated decision threshold.
- Generated **plain-English SHAP explanations** that cite the top factors behind each decision.
- Excluded **gender and family status**, which are protected attributes under fair-lending rules. A test fails the build if either reaches the model. Removing them cost 0.001 ROC-AUC.

## Architecture
A FastAPI service (`/score`, `/health`) with structured logging, environment-configurable thresholds and artifact-fingerprint versioning, plus a Streamlit demo with a risk gauge and SHAP chart. A pytest suite includes a **held-out model-quality regression gate**, so a worse model fails CI.

## Results
On a held-out set of 61.5k applicants with an 8.1% default rate, the model reaches ROC-AUC 0.777. Calibration is the real win: when ClearScore says an applicant has a 20% chance of default, roughly 20% of such applicants do. A lender can price risk and set approval limits from that number directly.

The decision threshold (0.160) is a deliberate trade-off. It catches about 47% of defaults at 25% precision. That suits a first-line screen that sends borderline applicants to human review rather than declining them automatically.
