---
title: SAVE Engine
tagline: A fraud decision engine that approves, steps up or blocks each card payment, whichever is cheapest in expected cost.
headline: €3,711 vs €4,615 for the best fixed rule
audience: Fraud and risk teams who have to balance fraud losses against friction for genuine customers.
constraints:
  - Decisions per transaction, with the reason shown
  - Cost depends on the amount at stake, not only on the fraud score
  - Only 115 frauds in the test period, so every metric needs an interval
problem: A fixed fraud threshold treats a €2 payment and a €2,000 payment the same way, so it either blocks too much or lets too much money through.
stack: [Python, LightGBM, SHAP, FastAPI, React, TypeScript]
role: Solo build. Data splits, model and calibration, cost policy, API, and the dashboard.
metrics:
  - { label: Total cost vs best fixed rule, value: "€3,711 vs €4,615" }
  - { label: PR-AUC (LightGBM), value: "0.79" }
  - { label: Held-out transactions, value: "92,575" }
repo: https://github.com/JannsenRamos/Adaptive-Risk-Engine-for-Money-Transactions
loopClip: /videos/save-engine-loop.mp4
video: /videos/save-engine.mp4
poster: /images/save-engine.jpg
order: 4
cover:
  number: "04"
  name: "SAVE Engine"
  line: "Fraud decisions priced, not thresholded."
  sub: "€3,711 vs €4,615 for the best fixed rule, on 92,575 held-out transactions."
  emblem: "ledger"
  bg: "#e8efe4"
  fg: "#1d2a1f"
  accent: "#a31d1d"
  muted: "#4d5a4f"
---

## Problem
Fraud controls trade lost money against annoyed customers. A single score threshold ignores how much is at stake: blocking a €2 payment that is probably fraud can cost more, in expected terms, than asking the customer to confirm it.

## Approach
- **Real data, time-ordered split:** the ULB credit-card dataset (48 hours of real transactions, amounts in euros). Trained on hours 0–26, calibrated on 26–36, tested on 36–48. No shuffling.
- **Calibrated risk:** LightGBM with Platt calibration, compared against logistic regression. The policy multiplies probabilities by amounts, so they have to be right.
- **Cost policy:** for every transaction the engine computes the expected cost of approve, step-up and block (fraud liability, step-up friction and catch rate, the cost of wrongly blocking a customer) and picks the cheapest. Bigger amounts move both thresholds down.
- **Reasons:** the top five SHAP contributions for every decision.

## Architecture
A FastAPI backend (`/api/score`, `/api/replay`, `/api/policy/evaluate`) serves a React dashboard on the local machine:
- **Results:** held-out metrics and policy costs.
- **Policy:** cost sliders that redraw the approve, step-up and block boundaries.
- **Decide:** one real test transaction, its expected costs and its SHAP reasons.
- **Replay:** the test period played back, cost policy against the best fixed rule.

A Scenario page with simulated attacks on synthetic personas is labelled as simulated and never feeds a reported metric.

## Results
All numbers are on the held-out 12 hours: 92,575 transactions, 115 frauds.
- LightGBM PR-AUC **0.79** (95% CI 0.72–0.86), against 0.59 for logistic regression.
- Total cost **€3,711** for the cost policy, against **€4,615** for the best two-threshold rule and €5,553 for the best single threshold, both tuned on the calibration period. Approving everything would cost €16,413.
- The cost policy stops **81%** of fraud euros. The trade-off is more step-ups: 540 genuine customers are interrupted, against 219 for the best fixed rule.
- With only 115 frauds the saving is uncertain: its 95% interval includes zero, and the cost policy is cheaper in 89% of bootstrap resamples. The dashboard shows the intervals, not just the point estimates.
