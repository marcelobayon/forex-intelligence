# MILESTONE_1_PLAN.md — Historical EUR/USD Scanner & Decision Log

**Owner:** Marcelo Bayon · **Version:** v0.3 (DRAFT) · **Updated:** 2026-12-07
**Scope gate:** no paper execution in this milestone. **Reproducibility is the first milestone, not profitability.**

> **Changes in v0.3:** reproducibility named as the first milestone; **fourth data partition** (journal-reconciliation) excluded from all performance calcs, with exact excluded dates; journal §updated to the **re-verified** state + reported-unverified April records (see `journal/SOURCE_SNAPSHOT.md`); **tick → S5 → stop-first** intrabar hierarchy with S5 not treated as guaranteed; **precise historical-vs-live capture experiment**; **P4 blocked** until measurable candidate definitions + fixtures exist; **signal-qualification vs profitability**, **version preservation**, and **audit trail** added; baseline referenced.

## Three questions, kept separate (do not conflate)

Sequential, independent gates — passing one does **not** prove the next:
- **Gate 1 — Reproduction:** reproduce what Marcelo observed? (journal reconciliation)
- **Gate 2 — Objective identification:** identify the setup from explicit rules, without his eye? (engine validation)
- **Gate 3 — Measurable edge:** pays after costs? (historical here; forward later)

Milestone 1 delivers Gate 1 + Gate 2 and the *apparatus* for Gate 3 — it does **not** claim an edge. **If we cannot trust where a signal came from, which prices were used, and why it was accepted or rejected, no profitability report can be trusted either.** The goal is a scanner that explains precisely why it skipped 100 opportunities.

## Deliverables

Foundation (no PI coupling) · OANDA historical ingestion (bid/ask/mid, quality-stamped) · deterministic indicators · strategy engine over the candidate grid (baseline-first) · **decision log** · **journal-reconciliation report** · test suite (determinism, no look-ahead, rule logic).

## Data-split methodology (anti-overfitting) — approved in principle

**Four partitions**, time-ordered, over the ingested **M5/M15 history** (deep, independent of the journal):
1. **Development** — strategy construction + threshold exploration (~60%).
2. **Validation** — candidate comparison + selection (~20%).
3. **Out-of-sample** — locked strategy, examined **once** (~20%).
4. **Journal reconciliation** — the dates Marcelo journaled, used **only** to compare his documented decisions vs engine decisions (Gate 1).

**Leakage control:** because the journal informs strategy *definition*, the journal-reconciliation dates are **excluded from the performance calculations of all three historical partitions.** Reproducing them in Gate 1 is fine; scoring profitability on them is not.

**Excluded journal dates (current):** 2026-02-16, 02-17, 02-18, 02-19, 02-20, 02-23, 02-24, 02-25, 02-26, 03-02, 03-03, 03-04, 03-05, 03-09, 03-10, 03-11, 03-12, 03-16, 03-24, 03-25 (20 dates) — plus the 2025 pre-period (02-09, 02-10) and any April dates once verified. **Exact resulting candle counts per partition are a required P2 output** (documented, not assumed), recomputed if April is added.

## Journal handling (re-verified 2026-12-07; preserved; unverified for performance)

Full provenance in [`journal/SOURCE_SNAPSHOT.md`](./journal/SOURCE_SNAPSHOT.md); the supplied export is preserved verbatim at `journal/journal_export_supplied_2026-11-17.csv`.

- **22 dated entries**, **02/09/2025 → 03/25/2026**, identical in the live Sheet and the uploaded CSV (both re-checked 2026-12-07).
- **2025 (02/09, 02/10):** separate pre-period bucket — excluded from reconciliation and tuning. Not deleted.
- **2026 (02/16 → 03/25):** the reconciliation set (20 entries; ~6 executed demo trades).
- **April 2026 (04/07, 04/08 ×2, 04/16, 04/30): REPORTED-UNVERIFIED.** Listed in an external-assistant review but **absent** from both sources available here; only dates + one-line labels exist. **Preserved separately, not merged, not discarded** — merging unverifiable rows would violate the provenance rule. Needs the actual export from Marcelo to verify and fold in. The two 04/08 records are kept distinct unless shown to be duplicates.
- **Performance columns are UNVERIFIED, not ground truth.** Flagged, preserved verbatim (e.g., 02/18 Close `1.8403`/Net `0.65644` impossible; 03/03 Net sign vs short narrative; 03/02 Risk "0.05 pips"; 03/10 Enter/Close populated but Trade Executed=FALSE). Outcomes reconstructed **only** where entry/exit price + direction support it, labeled *inferred*.

### Reconciliation report categories (Gate 1)

Per 2026 entry, engine decision vs Marcelo's documented decision → **Agree** / **Disagree** / **Cannot determine intent**, with his **original notes preserved and shown**.

## Execution-pricing model (for outcome measurement)

- **Indicators on bid candles** as a starting point — **but verify** the bid series actually matches the chart price basis Marcelo viewed in MT5 and TradingView (don't assume every chart shows the same series; see Verification B).
- **Outcomes modeled with bid/ask:** long entry = ask, exit = bid; short entry = bid, exit = ask. Spread + slippage included. OANDA pricing is **not assumed** equal to MT5/TradingView.

## Intrabar stop/target ordering — resolution hierarchy

When a single candle's range spans both stop and target, resolve *which came first* in this order:
1. **Tick-level data**, if available and reliable.
2. **S5 candles**, *when they resolve the ordering* — noting a 5-second candle can itself contain both levels and **not** reveal order.
3. **Conservative stop-first assumption** when ordering remains ambiguous.

**S5 is a supporting measurement tool, not a dependency.** The primary strategy runs on M5/M15. **Validate S5 historical availability + pagination cost before relying on it**, and do **not** build years of S5 infrastructure before proving it is necessary (Verification A).

## Provenance, quality & audit (architectural requirement)

Every decision-log row traces to the exact candle ids, their provider + data-quality status, the operating-config version, and the strategy-variant version. Low-quality/questionable input is flagged and **blocks** a confident signal. **Signal qualification is recorded separately from trade outcome.** A complete **audit trail** records data, configuration, rule, and strategy-version changes; historical results stay bound to the version that produced them and are **never silently recomputed** under newer rules.

## Phased tasks

**P1 — Foundation (strategy-agnostic; proceeding).** Repo skeleton; migrations for versioned operating-configs, strategy-definitions/variants, instruments, candles (provenance + quality), audit events. Capability-flag config. Auth/RLS. Health endpoint.

**P2 — Market data + verifications (proceed with gates).** Broker-independent provider interface; OANDA adapter (data-only); ingest EUR/USD 15m+5m (bid/ask/mid); normalize + quality-stamp; integrity checks. **Document split boundaries + candle counts.**
- **Verification A (S5):** actual S5 historical depth + pagination cost; decide if/where S5 is worth it. Do not assume depth.
- **Verification B (price):** overlapping-capture experiment — same instrument + timestamps from OANDA historical vs live stream; compare **bid, ask, spread, candle OHLC, and differences at candle boundaries**; include **MT5** observations where possible; **verify the chart price basis** (bid vs other) rather than assuming. Goal: attribute any differences to provider, spread, candle construction, or timing.

**P3 — Indicators.** Deterministic EMA (both sets), completed candles only, bid basis (verified per B), warm-up documented.

**P4 — Strategy engine. HOLD.** Starts only after: journal discrepancy resolved/snapshotted (done for now), partitions fixed (done), and **every implemented candidate has an objective definition + parameters + passing/failing fixtures** (`STRATEGY_DEFINITION.md` §4). Pure function `(candles, config, variant) → signal{status, qualified, rules_passed, rules_failed, entry, stop, target, R, provenance, explanation}`.

**P5 — Backtest replay + decision log.** Chronological, no look-ahead, reproducible; one explained row per in-window bar.

**P6 — Reconciliation + reporting.** Engine-vs-journal agreement (categories above); per-variant summary under the four-partition method, baseline-first, full grid, net/R/CI.

## Acceptance tests (Milestone 1) — sign-off needed before P4

- EMA matches an independent hand-computed fixture; warm-up correct; **bid basis verified against the chart price basis**.
- No look-ahead provable by replay; forming candle never read.
- Window/day enforced in `America/Denver` across a DST boundary.
- **Baseline (§1.5) implemented and testable on its own.**
- **Each candidate dimension (A1/A2, B1/B2, C1/C2/C3, D1/D2/D3, E1/E2, F1/F2/F3, G) has passing + failing fixtures, and a measurable definition exists first.**
- C1/C2/C3 fire **independently** (not merged).
- Determinism: same candles → identical decision log.
- Bid/ask outcome model applies correct side per direction; spread/slippage included.
- Intrabar ordering: tick → S5 → stop-first hierarchy; the "S5 still ambiguous → stop-first" path is tested.
- Provenance present on every row; low-quality input blocks a signal; **qualification recorded separately from outcome.**
- Reconciliation classifies agree/disagree/cannot-determine over the 2026 set; 2025 pre-period separate; April handled as reported-unverified.
- Journal-reconciliation dates excluded from all performance partitions (test asserts the exclusion).

## Deferred to Milestone 2+

Paper accounts; **position sizing from stop distance + chosen dollar risk** (removes the lot/pip/risk confusion); simulated fills; stop/target execution; duplicate-order protection; approval/auto modes; dashboard; alerts; AI assistant.

## Blockers / dependencies

OANDA practice token (P2 verifications) · measurable candidate definitions + acceptance-test sign-off (P4) · **April journal source export** (complete reconciliation) · exact per-partition candle counts (P2 output).
