import { snapshotDays } from "./data/snapshot.js";

const cacheKey = "jeshu-collab:calendar";
const endpoint = "https://github-contributions-api.jogruber.de/v4/jeshu-collab?y=last";

// Only replace the last good calendar with a complete, chronological year.
export function validCalendar(days, previous = snapshotDays) {
  if (!Array.isArray(days) || days.length < 364 || days.length > 371) return false;
  const start = Date.parse(days[0]?.date);
  if (!Number.isFinite(start)) return false;
  return (
    days.every(
      (day, i) =>
        day?.date === new Date(start + i * 86400000).toISOString().slice(0, 10) &&
        Number.isSafeInteger(day.count) &&
        day.count >= 0 &&
        Number.isInteger(day.level) &&
        day.level >= 0 &&
        day.level <= 4,
    ) && days.at(-1).date >= previous.at(-1).date
  );
}

export function loadCalendar() {
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (validCalendar(cached)) return cached;
  } catch {
    /* Private browsing or corrupt cache. */
  }
  return snapshotDays;
}

export async function fetchCalendar(previous) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(endpoint, {
      signal: controller.signal,
      cache: "no-store",
      referrerPolicy: "no-referrer",
    });
    if (!response.ok) throw new Error(`Calendar HTTP ${response.status}`);
    const { contributions } = await response.json();
    if (!validCalendar(contributions, previous)) throw new Error("Invalid or outdated calendar");
    try {
      localStorage.setItem(cacheKey, JSON.stringify(contributions));
    } catch {
      /* The current page can still use the response. */
    }
    return contributions;
  } finally {
    clearTimeout(timeout);
  }
}
