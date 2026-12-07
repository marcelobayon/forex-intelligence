// Shared types. Kept aligned with the SQL enums in supabase/migrations/0001_init.sql.
// FX prices are fixed-scale decimals handled as strings/numbers — never money floats.

export type Timeframe =
  | "S5" | "S10" | "S15" | "S30"
  | "M1" | "M5" | "M15" | "M30"
  | "H1" | "H4" | "D";

export type PriceBasis = "bid" | "ask" | "mid";
export type DataProvider = "oanda" | "mt5" | "manual";
export type CandleQuality =
  | "ok" | "missing" | "duplicate" | "out_of_order" | "stale" | "suspect";
export type MarketDirection = "long" | "short" | "none";
export type AppRole = "owner" | "admin" | "viewer";
