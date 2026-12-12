# Devpost write-up — AkarBelajar (paste-ready)

**Project name:** AkarBelajar — Find the root, not just the wrong answer
**Tagline:** A misconception-first diagnostic that maps why a learner is stuck, repairs the missing prerequisite, and retests with a question they have never seen.

## Inspiration — the problem (30%)

ConstructEd asks how we help people develop deeper understanding instead of chasing right answers. In Indonesia, the World Bank / UNESCO-UIS Learning Poverty brief (April 2024, latest pre-COVID data) reports **53% of children at late primary age were not proficient in reading**. Those children grow up. Many become workers and parents who left school early and now try to learn again — wage slips, discounts, measurements, a child's homework. When they take a quiz and score 4/10, the score tells them nothing about where to restart, so they restart from zero or give up. The real problem is not wrong answers; it is that our tools throw away the most informative part of a wrong answer: *which* wrong answer it was.

## What it does

AkarBelajar ("akar" = root, "belajar" = learning) is an offline, bilingual (EN/ID), no-account web app:

1. **Diagnose** — 8 questions along a fractions → percent → pay/discounts path. Every distractor is engineered to reveal a named misconception (e.g. adding percents with different bases, adding fractions straight across, scaling a ratio by adding). Learners also report confidence, so *sure-but-wrong* misconceptions — the ones that never self-correct — surface first.
2. **Root map** — a prerequisite graph shows solid nodes and the exact node where understanding broke, each diagnosis with its evidence count and a "this doesn't fit me" escape: a label is a hypothesis, never a verdict.
3. **Repair & retest** — a three-minute repair (name it, see it in a visual bar, try it), then an *isomorphic* retest: same idea, new numbers, so memorisation cannot fake learning.
4. **Evaluation lab** — a clearly-labelled seeded simulation (n=240 synthetic learners, assumptions printed in the UI) that is the measurement instrument for a real pilot — explicitly not claimed as real-world evidence.

## Creativity (25%)

Quizzes grade; tutors explain; almost nothing *diagnoses from the distractor*. AkarBelajar inverts assessment: the wrong answers are the data, confidence is a signal, and the output is not a score but a map with a repair path. The engine (misconception tags + prerequisite graph + isomorphic retest) is subject-agnostic — reading comprehension or workplace safety are new graphs, not new products.

## Quality of prototype (25%)

Fully working in the browser, zero dependencies, works offline on a cheap phone, no data leaves the device, local JSON report export. The diagnostic engine is unit-tested headlessly (question integrity, diagnosis ranking, deterministic simulation). Try the "worked example" button to see a percent-base diagnosis in one click, or answer as a stuck learner yourself.

## Evaluation & planning (20%)

We refuse to invent user data. The lab simulation states its assumptions (misconception prevalence 5–55% by ability; 62% repair rate) and exists to be replaced by pilot data. Planned pilot: 30–50 adult learners through a community learning centre, pre/post with counterbalanced forms, primary outcome = misconception recurrence on isomorphic items after 7 days, guardrails = confidence calibration, time-to-repair, abandonment by device class, and teacher review of every diagnosis label before any scale-up. Roadmap: validate labels with Indonesian maths teachers → reading graph → teacher dashboard aggregating class root maps on-device → printable repair cards for low-connectivity rooms.

## Built with

Vanilla HTML/CSS/JS (deliberately: offline, no build, no CDN), AI coding assistance — disclosed as the rules encourage; per the official page AI use does not affect scoring.

## Links

- Prototype: (GitHub Pages URL — fill after deploy)
- Repository: (GitHub repo URL — fill after creation)
- Video: (optional — fill if recorded)
