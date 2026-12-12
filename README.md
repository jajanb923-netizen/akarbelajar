# AkarBelajar — Find the root, not just the wrong answer

**ConstructEd 2026 (LeapOn) entry · Understand & Diagnose track**

A wrong answer is a symptom. Most quizzes tell a learner *that* they are wrong; AkarBelajar reads *which* wrong answer they chose, names the misconception behind it, walks back to the missing prerequisite on a root map, repairs it in three minutes, then retests with an isomorphic question that cannot be memorised.

## Why this problem

In the latest pre-COVID data reported by the World Bank / UNESCO-UIS *Indonesia Learning Poverty Brief* (April 2024), **53% of Indonesian children at late primary age were not proficient in reading**. Years later many are workers and parents trying to learn again — and a score of "4/10" does not tell them where to restart. A root map does: e.g. *"20% off, then 10% off = 30% off"* is not carelessness, it is a missing percent-base prerequisite.

## What it does

1. **Diagnose** — 8 questions (fractions → percent → pay/discounts). Every distractor is tagged with the misconception it reveals; the learner also reports confidence, so *sure-but-wrong* answers — the ones that will never self-correct — are flagged first.
2. **See the root** — a prerequisite graph lights up solid nodes, and the exact node where understanding broke, with the evidence count for each diagnosis and a "this doesn't fit me" escape (a label is a hypothesis, never a verdict).
3. **Repair & retest** — a 3-minute repair (name it → see it in a visual bar → try it), then a fresh isomorphic question with new surface numbers. Success = the misconception does not recur on a question never seen.
4. **Evaluation lab** — a clearly-labelled, seeded simulation (n=240 synthetic learners, assumptions stated in the UI) that acts as the measurement instrument for a real pilot. It is **not** evidence from real learners and is never presented as such.

## Design choices that matter

- **Offline, no account, no data leaves the device** — built for low-connectivity learners on cheap phones; report export is a local JSON download.
- **Bilingual EN/ID** toggle, including every question, diagnosis and repair.
- **Subject-agnostic engine**: misconceptions + prerequisite graph + isomorphic retest. New subjects are new graphs, not new code.
- **Honest evaluation**: primary outcome = misconception recurrence on isomorphic items after 7 days; guardrails = confidence calibration, time-to-repair, abandonment. Pilot: 30–50 adult learners via a community learning centre, teacher review of every label before scale-up.

## Run it

Open `index.html` in any browser (or serve the folder: `python3 -m http.server`). No build step, no dependencies, no network calls.

Logic tests (Node): the diagnostic engine is exported from `app.js` (`diagnose`, `simulate`, question/misconception integrity) and was verified headlessly — every question has exactly one correct option, every distractor maps to a named misconception with a retest item, and the simulation is deterministic.

## AI disclosure

Built with AI coding assistance, as ConstructEd 2026 explicitly permits and encourages disclosing; AI use does not affect scoring per the official page.

## Sources

- World Bank / UNESCO-UIS, *Indonesia Learning Poverty Brief*, April 2024: https://documents1.worldbank.org/curated/en/099082924151529593/pdf/P17920918b1c2f0f61abb41e1a5d85e5dd2.pdf
- ConstructEd 2026 official page: https://constructed-2026.devpost.com/
