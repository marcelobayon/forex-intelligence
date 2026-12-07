# Journal — Source Snapshot & Provenance

**Owner:** Marcelo Bayon · **Compiled:** 2026-12-07 · **Status:** DRAFT / reference only
**Rule:** a questionable or unverifiable input never silently becomes a reliable record. Reported ≠ verified.

> ⚠️ Contains personal trading notes. This is a **private** repo; scrub before any public exposure.

## 1. Sources held and re-verified

| Source | What it contains | Last verified |
|---|---|---|
| Live Google Sheet (`165Ymnbp9…`, tab `Journal`) | 22 dated entries, **02/09/2025 → 03/25/2026** | 2026-12-07 |
| Uploaded CSV (`journal_export_supplied_2026-11-17.csv`, this folder) | Same 22 entries, identical range | 2026-12-07 |

Both sources agree and both **end 03/25/2026**. The `Trades`, `Monthly Report`, and `Annual Report` tabs were also checked — no EUR/USD journal entries dated after 03/25/2026.

## 2. Verified entries (22)

"Reconciliation set" = the Feb–Mar **2026** entries. The two **2025** entries are a separate pre-period bucket (excluded from reconciliation and from all performance calcs).

| # | Date | Window | Dir | Executed | Integrity flag |
|---|---|---|---|---|---|
| 1 | 02/09/2025 | 3-4 | Long | "Not Entered" | exec flag vs "Not Entered" mismatch · **pre-period** |
| 2 | 02/10/2025 | 3-4 | Long | no | **pre-period** |
| 3 | 02/16/2026 | 3-4 | Short | Demo | Net sign vs Profitable=TRUE; "1R vs 0.02 lot" confusion |
| 4 | 02/17/2026 | 3-4 | Short | Demo | — |
| 5 | 02/18/2026 | 3-4 | Short | Demo | **Close `1.8403` & Net `0.65644` impossible for EUR/USD** |
| 6 | 02/19/2026 | 3-4 | — | no | no setup |
| 7 | 02/20/2026 | 6-7 | — | no | window variant |
| 8 | 02/23/2026 | 2-3 | Long | no | window variant; "transition" |
| 9 | 02/24/2026 | 3-4 | Short | no | transition (20/200 cross) |
| 10 | 02/25/2026 | 3-4 | Long | no | transition (100/200 referenced) |
| 11 | 02/26/2026 | 3-4 | Long | no | transition (15m/5m disagreement) |
| 12 | 03/02/2026 | 3-4 | Short | yes | Risk logged "0.05 pips"; sizing confusion |
| 13 | 03/03/2026 | 3-4 | Short | yes | Net sign conflicts with short narrative; manual close |
| 14 | 03/04/2026 | — | — | no | Enter/Close populated but not entered |
| 15 | 03/05/2026 | — | — | no | — |
| 16 | 03/09/2026 | — | Short | Demo | entered before confirmation; MT5/TradingView spread noted; Risk "0.0006" |
| 17 | 03/10/2026 | 3-4 | Long | **no (hesitated)** | Enter/Close populated but Trade Executed=FALSE |
| 18 | 03/11/2026 | 3-4 | — | no | — |
| 19 | 03/12/2026 | 3-4 | Short | no | transition |
| 20 | 03/16/2026 | — | Short | no | transition |
| 21 | 03/24/2026 | 3-4 | — | no | — |
| 22 | 03/25/2026 | 3-4 | — | no | — |

Executed demo trades: ~6 (#3,4,5,12,13,16). **Performance columns (Net/Profitable) are UNVERIFIED** and are not used as ground truth; outcomes are reconstructed only from entry/exit price + direction where those support it, and labeled *inferred*.

## 3. Reported-but-UNVERIFIED April 2026 records

Five April records were listed in an external (ChatGPT) review pasted into the conversation. They are **not present** in either source in §1. Only dates + one-line labels are available — **no prices, direction, or notes.**

| Date | Reported label | Status |
|---|---|---|
| 2026-04-07 | Trade/setup observation | reported-unverified |
| 2026-04-08 | No-trade observation | reported-unverified |
| 2026-04-08 (3:41 AM) | Another entry | reported-unverified; keep separate (not assumed duplicate) |
| 2026-04-16 | Entry, incomplete trade info | reported-unverified |
| 2026-04-30 | No-trade observation | reported-unverified |

**Provenance:** user-reported via external-assistant paste; absent from live Sheet and uploaded CSV as of 2026-12-07.
**Handling (documented, per instruction not to discard or merge):**
- **Preserved** here as reported records. **Not discarded.**
- **Not merged** into the verified set or the reconciliation set — their contents cannot be verified and merging unverifiable rows would violate the provenance rule.
- **Two possibilities, unresolved:** (a) a more complete export was pasted into the other assistant than was shared here; (b) the rows were introduced/confabulated in that session. The underlying export resolves it.
- **Needed from Marcelo:** the actual April-bearing export (re-upload the CSV/XLSX given to ChatGPT, or add the rows to the live Sheet). On receipt, they are verified, snapshotted with a new dated export, and folded into the reconciliation set.

## 4. Reconciliation scope (current)

- **Gate 1 reconciliation set:** 2026-02-16 → 2026-03-25 (20 entries), pending possible April addition.
- **Excluded from all performance partitions** (dev/validation/out-of-sample) — see `MILESTONE_1_PLAN.md`.
- **Pre-period bucket:** 2025-02-09, 2025-02-10 — retained, not used for reconciliation or tuning.
