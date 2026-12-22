// Days are plain 'YYYY-MM-DD' text, so they sort and compare correctly without time zones.

/** Today in the Philippines. Set SITE_TODAY (e.g. 2026-12-25) to preview another day. */
export function today(now = new Date()): string {
  return (
    process.env.SITE_TODAY ||
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila' }).format(now)
  );
}

/** An event stays upcoming until its day ends. */
export function isPast(day: string, currentDay = today()): boolean {
  return day < currentDay;
}

/** True on the first day, the last day and every day between. */
export function isWithin(start: string, end: string, currentDay = today()): boolean {
  return start <= currentDay && currentDay <= end;
}

function format(day: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat('en-GB', { ...options, timeZone: 'UTC' }).format(new Date(day));
}

/** 14 March 2027 */
export const formatDate = (day: string) =>
  format(day, { day: 'numeric', month: 'long', year: 'numeric' });

/** 14 */
export const formatDayNumber = (day: string) => format(day, { day: '2-digit' });

/** Mar */
export const formatMonth = (day: string) => format(day, { month: 'short' });

/** '13:30' becomes 1:30 PM */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(':');
  const hour = Number(hours);
  return `${hour % 12 || 12}:${minutes} ${hour < 12 ? 'AM' : 'PM'}`;
}
