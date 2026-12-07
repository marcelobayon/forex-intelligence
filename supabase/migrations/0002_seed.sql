-- =============================================================================
-- Forex Intelligence — 0002_seed
-- Seeds EUR/USD, the APPROVED 03:00–04:00 America/Denver operating config
-- (versioned), and the DRAFT baseline strategy version.
-- The strategy row is a CANDIDATE testing reference — NOT an approved production
-- rule (is_locked=false, status='draft_candidate'). See docs/STRATEGY_DEFINITION.md.
-- =============================================================================

insert into public.instruments (symbol, display_name, pip_size, price_precision)
values ('EUR_USD', 'EUR/USD', 0.00010, 5)
on conflict (symbol) do nothing;

insert into public.operating_configs
  (config_key, version, is_active, instrument_id, timezone, trading_days,
   window_start, window_end, trend_timeframe, entry_timeframe,
   reward_to_risk, max_trades_per_session, account_type)
select 'eurusd-denver-0304', 1, true, i.id, 'America/Denver', '{1,2,3,4}',
       '03:00', '04:00', 'M15', 'M5', 1.0, 1, 'paper'
from public.instruments i where i.symbol = 'EUR_USD'
on conflict (config_key, version) do nothing;

insert into public.strategy_definitions (name, description)
values ('eurusd-trend-pullback',
        'EUR/USD 15m-bias / 5m-pullback trend-pullback strategy (under investigation)')
on conflict (name) do nothing;

insert into public.strategy_versions (strategy_id, version, label, is_locked, rules)
select d.id, 1, 'baseline (DRAFT — testing reference, not approved)', false,
  jsonb_build_object(
    'status', 'draft_candidate',
    'ema_set', jsonb_build_array(50, 200),
    'bias', '15m_only',
    'pullback', '5m',
    'confirmation_candles', 1,
    'stop', 'structural',
    'reward_to_risk', 1.0,
    'note', 'Baseline per STRATEGY_DEFINITION.md s1.5. Candidate, not production.'
  )
from public.strategy_definitions d where d.name = 'eurusd-trend-pullback'
on conflict (strategy_id, version) do nothing;
