# Forex Intelligence

Personal, **paper-only** EUR/USD market-monitoring, strategy-analysis, and backtesting platform. An **honest measurement system** for Marcelo's trading strategy — not a bot built to look profitable, and not a real-money trader.

> ⚠️ **Status: DRAFT.** Phase 0 approved; **P1 foundation** in progress (this is the strategy-agnostic scaffold). Strategy rules are **candidate hypotheses under investigation — not approved production rules.** No real-money execution exists or is planned.

## Planning documents

- [`ABOUT_PROJECT.md`](./ABOUT_PROJECT.md) — canonical project doc.
- [`docs/MILESTONE_1_PLAN.md`](./docs/MILESTONE_1_PLAN.md) — Milestone 1 build plan.
- [`docs/STRATEGY_DEFINITION.md`](./docs/STRATEGY_DEFINITION.md) — candidate strategy worksheet.
- [`docs/journal/SOURCE_SNAPSHOT.md`](./docs/journal/SOURCE_SNAPSHOT.md) — journal provenance & reconciliation snapshot.

## Three questions this project keeps separate

1. **Reproduction** — reproduce what was observed? (journal reconciliation)
2. **Objective identification** — identify the setup from explicit rules? (engine validation)
3. **Measurable edge** — does it pay after costs? (historical, then forward)

Passing one does not prove the next. **Reproducibility is the first milestone, not profitability.**

## Stack

Next.js 14 (App Router) · TypeScript · Supabase (Postgres + Auth, RLS) · Netlify · Vitest. Conventions mirror Portfolio Intelligence; there is **no code or data coupling** to it.

## Running locally (P1 foundation)

```bash
npm install
npm run dev     # http://localhost:3000  → shows a truthful "not connected" state
npm test        # vitest unit tests (crypto, capability flags, session window)
```

The app **boots with no environment set** and reports which capabilities are connected. See [`.env.example`](./.env.example). Health check: `GET /api/health`.

## Layout

```
ABOUT_PROJECT.md, docs/           Planning & methodology (DRAFT)
supabase/migrations/              0001_init (schema), 0002_seed (EUR/USD + config + draft baseline)
src/lib/config.ts                 Capability flags (boot-without-config)
src/lib/crypto.ts                 AES-256-GCM for provider tokens at rest
src/lib/time/session.ts           DST-safe trading-window logic (America/Denver)
src/lib/supabase/                 Server / admin / browser clients (null when unconfigured)
src/app/api/health/route.ts       Health + capabilities
tests/                            Vitest unit tests
```

Prices are stored as fixed-scale decimals (`NUMERIC(12,5)`), never floats. Every candle carries provider + quality status; every future decision is traceable to its candles, operating-config version, and strategy version.
