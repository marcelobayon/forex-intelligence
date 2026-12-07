# STRATEGY_DEFINITION.md — Candidate Strategy Worksheet

**Owner:** Marcelo Bayon · **Version:** v0.3 (DRAFT) · **Updated:** 2026-12-07
**Status:** DRAFT. **Nothing here is an approved production rule** except the operating frame (§1). All "candidate" items are hypotheses to be investigated, never represented as final.

> **Changes in v0.3:** added a simple **baseline candidate** (§1.5) as the testing reference; expanded methodology to **change one dimension at a time** against the baseline, pre-register thresholds, and report the full tested set (§3); added **measurable definitions required before P4** (§4) — EMA convergence, recent cross, swing, pullback, confirmation; added **signal-qualification vs trade-profitability** and **strategy-version preservation** (§5); updated open decisions (§7).

> **Legend:** 🟩 APPROVED frame · 🟨 CANDIDATE (investigate, not assumed) · ⬜ OPEN decision
> **Evidence legend:** *Documented* = Marcelo's verbatim journal words. *Inferred* = a rule the team derived (not confirmed).
> **Guiding principle:** honest measurement, not a flattering backtest. **Reproducibility is the first milestone, not profitability.**

---

## 0. Three distinct questions this project must not conflate

**Separate achievements; passing one does not prove the next:**
1. **Reproduction** — reproduce what Marcelo observed? (journal reconciliation)
2. **Objective identification** — identify the setup from explicit rules, independent of his eye? (engine validation)
3. **Measurable edge** — edge after costs? (historical, later forward)

This worksheet defines #2's candidates. It does **not** assert #3.

## 1. Operating frame — 🟩 APPROVED

EUR/USD · Mon–Thu · 03:00–04:00 America/Denver · trend 15m · entry 5m · one trade per session · starting R:R target 1:1 (revisitable) · indicators on completed candles only · No-trade is a valid, never-forced outcome.

## 1.5 Baseline candidate — 🟨 testing reference (NOT an approved final strategy)

A deliberately simple baseline, used as the comparison reference for every other candidate:
- 15-minute directional bias (EMA 50 vs 200).
- 5-minute pullback.
- **one** completed confirmation candle.
- structural stop.
- 1:1 initial target.

Every added condition (the 100 EMA, cross-timeframe agreement, transition filters, extra confirmation, alternate stops, market filters) must be shown to **improve on this baseline** in a robust, independently-validated way — not merely coexist with a profitable run. If an addition doesn't beat the baseline outside noise, it is dropped.

## 2. Candidate dimensions — 🟨 INVESTIGATE (orthogonal switches, compared against §1.5)

### A. EMA set
- **A1:** 20 / 50 / 200 · **A2:** 20 / 50 / 100 / 200
- *Documented:* "the 100 ema was crossing the 200 ema on the 15 minute" (02/25); "20 ema is crossing the 50 and 100 on the 5 minute" (03/12).
- *Inferred:* the 100 EMA **may** add filtering. **Not mandatory** — a candidate because Marcelo referenced it, proven or dropped on evidence.

### B. Directional-bias timeframe requirement
- **B1:** 15m defines bias · **B2:** 15m **and** 5m must agree
- *Documented:* "50 ema is above the 200 on the 15 but below on the 5 min so no trade" (02/26).
- *Inferred:* alignment was **sometimes** required; consistent vs situational is open.

### C. Transition / entanglement — **three distinct conditions, tested separately (never merged into one rejection rule)**
- **C1 — actual cross:** a watched EMA pair crossed within the last _N_ bars. *Documented:* "The 20 ema is crossing the 200 ema so the market it is in a transition … i am not going to trade" (02/23).
- **C2 — approaching/imminent cross:** EMAs converging toward a cross. *Documented:* "the 20 ema was about to cross the 200 ema" (02/25).
- **C3 — cross-timeframe disagreement:** 15m and 5m imply different directions. *Documented:* 02/24, 02/26.
- Measured and reported **independently**; whether each blocks a trade is tested, not assumed.

### D. Pullback definition — **test three**
- **D1:** retrace toward the **20 EMA** · **D2:** retrace toward the **200 EMA** · **D3:** retrace by **price/candle structure**, no EMA touch required.
- *Documented:* "the pull back to me was the candle stick being pushed back up to the 200 ema … back in the direction of the 200 ema" (03/09); other entries reference the 20 EMA.
- *Purpose:* discover whether an EMA is essential to the setup or merely a reference Marcelo used to recognize a pullback.

### E. Confirmation candle — **test both**
- **E1:** 1 closed 5m candle in trend direction · **E2:** 2 closed candles.
- *Documented:* "should i have waited for the second to close as the confirmation?" (03/09).

### F. Structural stop anchor — **test three**
- **F1:** pullback-candle wick · **F2:** confirmation-candle wick · **F3:** recent swing high/low.
- *Documented:* "should the … stop loss be the wick of the pull back candle or the wick of the confirming candle when shorting?" (03/03).
- Stop distance is a **rule output**, not ad-hoc. **No universal maximum stop distance is imposed** — the "70 pips felt too large" concern (02/18) is a question to investigate, not an invented threshold.

### G. Orderly-market / entry-distance filters — 🟨 **experimental candidates only**
- Candidate guards: skip if spread > _S_; skip if entry > _D_ pips (or _D_×ATR) from reference. Hypotheses, not baseline rules.

## 3. Methodology (anti-overfitting) — 🟩 APPROVED

- **Pre-registered grid** (this doc) locked before out-of-sample is examined.
- **Start from the §1.5 baseline and change ONE dimension at a time.** No automated "run every combination, keep the highest." Only after single-dimension effects are understood are limited combinations considered, still pre-registered.
- **Record every tested variant** (not just the winner), with: trade count, net expectancy in R, max drawdown, win rate, and an uncertainty measure (confidence interval / bootstrap). Report the **entire tested set**.
- **Pre-register threshold ranges** for _N, X, K, S, D_ before any search; no fishing.
- Time-ordered **dev / validation / out-of-sample** split; hold-out viewed **once**. **Journal-reconciliation dates are excluded from all three performance partitions** (see `MILESTONE_1_PLAN.md`).
- Multiple-testing correction applied — **but a correction does not make a large search reliable;** keeping the search small (one dimension at a time, baseline-relative) is the primary control.
- **Prefer the simpler variant** unless added complexity yields a robust, independently-validated improvement.
- **A low-trade-count variant is not "reliable" because its % return looks good.** Minimum sample gates; results stated net of costs, in R, with sample size and uncertainty.

## 4. Measurable definitions REQUIRED before P4 — ⬜ OPEN (gating)

A test fixture is meaningless until the rule is precise. **P4 does not begin until each implemented candidate has an objective definition, explicit parameters, and passing + failing fixtures.** These are currently undefined and need specification + your sign-off:

- **"Recent cross" (C1):** how many bars _N_ since a cross still counts as transition?
- **"Approaching/imminent cross" (C2):** exact convergence measure — EMA separation below _X_ (pips or ATR-normalized), and/or slope-closing over _M_ bars?
- **"Swing high / low" (F3):** fractal/pivot definition — how many bars on each side?
- **"Pullback" (D1/D2/D3):** how is retracement measured — distance to EMA in pips, % of prior impulse leg, or candle-structure rule — and what completes it?
- **"Confirmation candle" (E):** body-to-range ratio, close location, opposing-wick limit — exact thresholds.

Until defined, these remain honest gaps, not silent assumptions.

## 5. Integrity requirements — 🟩 APPROVED

- **Signal qualification ≠ trade profitability.** The scanner records whether a setup *qualified* independently of its outcome. A valid setup that hits its stop is still a valid signal; a profitable trade that violated the rules is **not** a successful strategy execution. These are tracked as separate fields, so discipline can later be measured against the system.
- **Provenance:** every decision traces to the exact candles (source + quality status), operating-config version, and strategy-variant version. A questionable/low-quality input is flagged and never silently becomes a confident decision.
- **Version preservation:** historical results stay attached to the strategy version that produced them. Moving 0.x → 0.y never silently reruns old results under new rules and presents them as the same backtest. Every data/config/rule/strategy change is in an audit trail.

## 6. What the journal does NOT yet define (honest gaps)

Threshold values _N, X, K, S, D_ (§4); whether A2/B2/C-conditions/filters are mandatory or situational; position sizing (Milestone 2 — computed from stop distance + chosen dollar risk, removing the lot/pip/risk confusion the journal shows).

---

## 7. Decisions still requiring your approval

1. **Baseline (§1.5)** — approve this as the testing reference.
2. **Measurable definitions (§4)** — these must be specified and signed off **before P4**; drafting them is the next strategy task.
3. **Threshold search ranges** — pre-register _N, X, K, S, D_ scan ranges before any tuning.
4. **April journal records** — provide the source export so they can be verified and folded into the reconciliation set (see `journal/SOURCE_SNAPSHOT.md`); until then they stay reported-unverified.
5. **Any remaining mis-statement** — flag any *inferred* rule above that misreads what you did.

*No strategy rule is official until it survives §3 on out-of-sample data and you approve it.*
