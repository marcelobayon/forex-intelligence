// Trading-session logic. All time math uses an IANA timezone via Intl, so DST
// transitions are handled automatically and no UTC offset is ever hard-coded.
// Weekdays use ISO numbering (1=Mon … 7=Sun) to match operating_configs.trading_days.

export interface SessionConfig {
  timezone: string; // IANA, e.g. "America/Denver"
  tradingDays: number[]; // ISO weekdays, 1=Mon … 7=Sun
  windowStart: string; // local "HH:MM" (inclusive)
  windowEnd: string; // local "HH:MM" (exclusive)
}

export interface LocalParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number; // ISO 1=Mon … 7=Sun
}

const ISO_WD: Record<string, number> = {
  Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7,
};

/** Wall-clock parts of a UTC instant in the given IANA timezone. */
export function localParts(at: Date, timeZone: string): LocalParts {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", weekday: "short",
  });
  const p: Record<string, string> = {};
  for (const part of dtf.formatToParts(at)) {
    if (part.type !== "literal") p[part.type] = part.value;
  }
  return {
    year: Number(p.year),
    month: Number(p.month),
    day: Number(p.day),
    hour: Number(p.hour),
    minute: Number(p.minute),
    weekday: ISO_WD[p.weekday],
  };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

/** True if the UTC instant falls on a trading day and inside [start, end) local. */
export function isWithinSession(at: Date, cfg: SessionConfig): boolean {
  const lp = localParts(at, cfg.timezone);
  if (!cfg.tradingDays.includes(lp.weekday)) return false;
  const cur = lp.hour * 60 + lp.minute;
  return cur >= toMinutes(cfg.windowStart) && cur < toMinutes(cfg.windowEnd);
}
