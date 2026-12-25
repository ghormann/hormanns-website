// Greg started experimenting with animated displays in 2001, which we count as year one.
export const yearsOfDisplay = new Date().getFullYear() - 2000;

export function yearCountInWords(n: number): string {
  const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
  const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  if (n < 10) return ones[n];
  if (n < 20) return teens[n - 10];
  const tensDigit = Math.floor(n / 10);
  const onesDigit = n % 10;
  return onesDigit ? `${tens[tensDigit]}-${ones[onesDigit].toLowerCase()}` : tens[tensDigit];
}

export const yearsOfDisplayWords = yearCountInWords(yearsOfDisplay);

// ---------------------------------------------------------------------------
// Season schedule
//
// The display opens two days before Thanksgiving (i.e. the Tuesday before) and
// runs nightly through January 1, unless SEASON_CLOSE_OVERRIDES says otherwise
// for that season. Everything below is derived so the dates and
// the Event structured data can never go stale.
// ---------------------------------------------------------------------------

export const SHOW_OPEN_HOUR = 17; // 5:00 PM
export const SHOW_CLOSE_HOUR = 23; // 11:00 PM
export const SHOW_HOURS_TEXT = '5:00 PM to 11:00 PM';

/** Thanksgiving Day (US): the fourth Thursday of November. */
export function thanksgiving(year: number): Date {
  const nov1 = new Date(year, 10, 1);
  const firstThursday = 1 + ((4 - nov1.getDay() + 7) % 7);
  return new Date(year, 10, firstThursday + 21);
}

/** Opening night: two days before Thanksgiving (the Tuesday before). */
export function seasonOpen(year: number): Date {
  const t = thanksgiving(year);
  return new Date(year, 10, t.getDate() - 2);
}

/** Last night (day in January) for seasons that run past New Year's Day. */
const SEASON_CLOSE_OVERRIDES: Record<number, number> = {
  2026: 7,
};

/** Closing night: January 1 of the following year, unless that season was extended. */
export function seasonClose(year: number): Date {
  return new Date(year + 1, 0, SEASON_CLOSE_OVERRIDES[year] ?? 1);
}

/**
 * The season the site should be talking about: the one currently running, or
 * — once a season has ended — the next one.
 */
export function currentSeasonYear(now: Date = new Date()): number {
  const y = now.getFullYear();
  // Early January (through closing night) still belongs to the previous November's season.
  if (now <= endOfDay(seasonClose(y - 1))) return y - 1;
  return y;
}

/**
 * The most recent season that has finished. Its figures (videos, stats) are
 * complete, unlike the upcoming or running season whose year page may exist
 * before the show has even opened.
 */
export function lastSeasonYear(now: Date = new Date()): number {
  return currentSeasonYear(now) - 1;
}

/** True while the display is actually running (date range, not time of day). */
export function isSeasonActive(now: Date = new Date()): boolean {
  const y = currentSeasonYear(now);
  return now >= seasonOpen(y) && now <= endOfDay(seasonClose(y));
}

/**
 * True from 30 minutes before the show starts until midnight (and until 12:30 AM
 * on Christmas morning, when we stay open for the countdown). Used to keep live
 * stats like the car count from showing in the daytime.
 */
export function isShowTime(now: Date = new Date()): boolean {
  if (!isSeasonActive(now) && !(now.getMonth() === 11 && now.getDate() === 25)) return false;
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes >= SHOW_OPEN_HOUR * 60 - 30) return true;
  return now.getMonth() === 11 && now.getDate() === 25 && minutes < 30;
}

function endOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);
}

const LONG_DATE = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
});

export function formatLongDate(d: Date): string {
  return LONG_DATE.format(d);
}

/** `YYYY-MM-DDTHH:mm:ss-05:00` — schema.org dates in US Eastern (EST in season). */
export function isoLocal(d: Date, hour: number): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(hour)}:00:00-05:00`;
}

/**
 * Turns a plain `YYYY-MM-DD` date (no specific time known) into a schema.org
 * datetime with a timezone, as midnight US Eastern. Every date this site
 * records — press coverage, video uploads — falls within the Christmas
 * season (Nov–Dec), which is EST, so the fixed `-05:00` offset is correct
 * here even though it wouldn't be for a date in summer.
 */
export function isoDate(dateStr: string): string {
  return `${dateStr}T00:00:00-05:00`;
}

export interface Season {
  year: number;
  open: Date;
  close: Date;
  openText: string;
  closeText: string;
  startDateIso: string;
  endDateIso: string;
  active: boolean;
  /** Runs past the usual New Year's Day close. */
  extended: boolean;
}

export function season(now: Date = new Date()): Season {
  const year = currentSeasonYear(now);
  const open = seasonOpen(year);
  const close = seasonClose(year);
  return {
    year,
    open,
    close,
    openText: formatLongDate(open),
    closeText: formatLongDate(close),
    startDateIso: isoLocal(open, SHOW_OPEN_HOUR),
    endDateIso: isoLocal(close, SHOW_CLOSE_HOUR),
    active: isSeasonActive(now),
    extended: close.getDate() > 1,
  };
}

/**
 * Whether the homepage should surface the "Come See the Lights" block.
 *
 * Visitor information is only useful in the run-up to and through the season,
 * so it shows from October 1 through January 15 and stays hidden the rest of
 * the year. Exported so the page and its client-side script agree on the rule.
 */
export const VISIT_WINDOW = { startMonth: 9, endMonth: 0, endDay: 15 } as const; // Oct 1 – Jan 15

export function inVisitWindow(now: Date = new Date()): boolean {
  const month = now.getMonth();
  if (month >= VISIT_WINDOW.startMonth) return true; // Oct, Nov, Dec
  return month === VISIT_WINDOW.endMonth && now.getDate() <= VISIT_WINDOW.endDay; // Jan 1–15
}

/**
 * Whether to invite people to the Christmas Eve countdown. Off from December 25
 * through January 15, when the event has just happened and the invitation would
 * read as stale; on the rest of the year.
 */
export function inviteToCountdown(now: Date = new Date()): boolean {
  const month = now.getMonth();
  const day = now.getDate();
  return !((month === 11 && day >= 25) || (month === 0 && day <= 15));
}
