# ABOUT_PROJECT.md — Forex Intelligence

**Owner:** Marcelo Bayon · **Version:** v0.3 (DRAFT)
**Status:** Phase 0 approved · P1 foundation in progress · strategy NOT approved · P4 gated
**Last updated:** 2026-12-07
**Companion docs:** `docs/MILESTONE_1_PLAN.md`, `docs/STRATEGY_DEFINITION.md`, `docs/journal/SOURCE_SNAPSHOT.md`

> Purpose: an **honest measurement system** that identifies and explains Marcelo's historical EUR/USD setups — not a bot built to look profitable, and not a real-money trader.
> **Reproducibility is the first milestone, not profitability.** If we cannot trust where a signal came from, which prices were used, and why it was accepted or rejected, the profitability report cannot be trusted either.
> **DRAFT notice:** candidate strategy rules are hypotheses under investigation, never approved production rules.

> **Changes in v0.3:** reproducibility-first stated as the governing sequence; added **signal-qualification vs trade-profitability**, **strategy-version preservation**, and a **complete audit trail** to principles; journal §updated to re-verified state with April as reported-unverified (snapshot); four-partition split noted.

---

## 1. What this is

A personal, paper-only platform to (a) ingest trustworthy EUR/USD data, (b) evaluate a documented, deterministic strategy, and (c) record and explain every would-be decision — so the strategy can be *measured* before it is trusted. First proof: the engine explains, bar by bar, why it would or would not take each setup.

## 2. Three questions this project refuses to conflate

**Separate achievements; passing one does not prove the next:**
1. **Reproduction** — reproduce what Marcelo observed? (journal reconciliation)
2. **Objective identification** — identify the setup from explicit rules, independent of his eye? (engine validation)
3. **Measurable edge** — pays after costs? (historical, then forward)

Reproducibility comes first. A scanner that explains precisely why it skipped 100 opportunities beats an impressive-but-unreliable backtest. We will not rush to a running bot.

## 3. Governing principles

1. **Honest measurement over flattering results.** Overfitting assumed until disproven; baseline-first, one dimension at a time; no variant chosen by raw profit; a low-trade-count run is not "reliable" because its % looks good.
2. **Deterministic engine.** Same candles → same indicators → same decisions. No LLM decides trades.
3. **Explainability + provenance.** Every decision traces to the exact candles (source + quality status), operating-config version, and strategy-variant version. **A questionable input never silently becomes a reliable result.**
4. **Signal qualification ≠ trade profitability.** The scanner records whether a setup qualified, independent of outcome: a valid setup that hits its stop is still a valid signal; a profitable trade that broke the rules is not a successful execution. Tracked separately, so discipline can be measured against the system.
5. **Version preservation + audit trail.** Historical results stay bound to the strategy version that produced them; never silently recomputed under newer rules. Data, config, rule, and strategy changes are all audited.
6. **Paper-only, enforced structurally.** No real-money path in the codebase — absent, not disabled.
7. **The journal calibrates; it does not score.** Source material for defining rules, not a performance dataset. Original wording preserved; documented facts kept distinct from inferred interpretations.
8. **Separation of concerns.** Operating config, strategy definition, strategy version, market data, and (later) execution are isolated.

## 4. Architecture — APPROVED

- Standalone app: own `forex-intelligence` repo, own Netlify, own Supabase. **No coupling to Portfolio Intelligence; PI is never imported or modified.**
- Reuse PI *conventions* by copying patterns: ordered SQL migrations as source of truth; boot-without-config capability flags; AES-256-GCM encryption of provider credentials (server-only); RLS everywhere; scheduled-function → secret-guarded API route; integer minor units for money; **FX prices as fixed-scale decimals, never float.**
- **Broker-independent market-data interface** — strategy code never talks to a provider directly.
- **Data provenance + quality status is first-class**: every candle carries source, timestamps, and a quality flag; low-quality inputs block confident signals.

## 5. Operating configuration — APPROVED (versionable)

EUR/USD · Mon–Thu · **03:00–04:00 America/Denver** · 15m trend · 5m entry · paper only. All time math in `America/Denver`, DST handled, no hard-coded offsets. **Operating config is versioned, separate from the strategy definition**, so alternate windows (documented: 02:00–03:00, 06:00–07:00) can be compared later without changing a rule.

## 6. Market data — decisions + open verifications

- **Primary: OANDA v20 practice API, data-only.** Bid/ask/mid candles, S5–monthly, ≤5000/request, history advertised to 2005.
- **MetaTrader 5 retained as manual reference** (not ingestion — needs a running Windows terminal).
- **No real-money execution.**
- **Indicators on bid candles (to be verified against the actual MT5/TradingView chart basis); outcomes modeled with bid/ask** (long in=ask/out=bid; short in=bid/out=ask) + spread + slippage. OANDA pricing **not assumed** equal to MT5/TradingView.
- **Intrabar ordering:** tick → S5 (when it resolves) → conservative stop-first; **S5 is a tool, not a dependency** — availability/cost validated before use.
- **Open verifications (need the token):** (A) S5 depth + cost; (B) precise historical-vs-live overlapping-capture experiment.

## 7. Strategy — NOT approved

A simple **baseline** (15m bias · 5m pullback · one confirmation · structural stop · 1:1) is the testing reference, not a final strategy. Everything else — EMA set, timeframe alignment, three transition conditions, three pullback definitions, 1-vs-2 confirmation, three stop anchors, filters — is a pre-registered candidate compared against the baseline. The 100 EMA is a legitimate candidate but **not mandatory without evidence**; no universal max-stop. **P4 is gated** until each implemented candidate has a measurable definition + fixtures. See `docs/STRATEGY_DEFINITION.md`.

## 8. Trading journal — status & integrity

- Calibration source material, **not** performance data; originals preserved verbatim (`docs/journal/`).
- **Re-verified 2026-12-07:** 22 dated entries, **02/09/2025 → 03/25/2026**, identical in the live Sheet and the uploaded CSV. The 2025 pair is a separate pre-period bucket; 02/16–03/25/2026 is the reconciliation set.
- **April 2026 records (5): reported-unverified** — listed in an external review but absent from both sources here; preserved separately in `SOURCE_SNAPSHOT.md`, not merged, not discarded, pending the actual export.
- Performance columns are **unverified**; confirmed errors flagged, not overwritten; outcomes reconstructed only where source supports it, labeled *inferred*.
- Reconciliation reports **agree / disagree / cannot-determine-intent**, original reasoning shown. Journal dates are excluded from all performance partitions.

## 9. Scope — Milestone 1 only

In: foundation; ingestion + quality; deterministic indicators; strategy evaluation across candidates (baseline-first); decision log; journal reconciliation. Out (deferred): paper execution, **position sizing (Milestone 2: from stop distance + chosen dollar risk)**, dashboard, alerts, AI assistant.

## 10. Security & safety

Server-side authz + RLS; provider token encrypted at rest, never in browser/logs; scheduled jobs secret-authenticated; idempotency keys; **paper-only is a missing capability, not a disabled one.**

## 11. Open decisions

Tracked in `docs/STRATEGY_DEFINITION.md` §7 and `docs/MILESTONE_1_PLAN.md` §Acceptance: baseline sign-off, measurable candidate definitions (gate P4), threshold ranges, and the April journal export. Nothing in the strategy is official until it survives out-of-sample testing and Marcelo approves it.

---

*Maintenance: propose edits as section + current text + proposed text + reason; Marcelo approves. Draft status preserved until explicitly promoted.*
