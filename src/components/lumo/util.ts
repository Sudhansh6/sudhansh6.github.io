// Shared helpers for the Lumo demos.

export const esc = (v: unknown) =>
  String(v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const pad = (n: number) => (n < 10 ? '0' : '') + n;
export const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const dayLabel = (d: Date) =>
  `${d.toLocaleDateString('en-GB', { weekday: 'short' })} ${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'short' })}`;
export const addDays = (n: number) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };

/** Airports the demos know: code → [city, time zone]. */
export const AIRPORTS: Record<string, [string, string]> = {
  SFO: ['San Francisco', 'America/Los_Angeles'], SEA: ['Seattle', 'America/Los_Angeles'], LAX: ['Los Angeles', 'America/Los_Angeles'],
  JFK: ['New York', 'America/New_York'], LHR: ['London', 'Europe/London'], CDG: ['Paris', 'Europe/Paris'],
  DOH: ['Doha', 'Asia/Qatar'], DXB: ['Dubai', 'Asia/Dubai'], SVO: ['Moscow', 'Europe/Moscow'],
  BLR: ['Bengaluru', 'Asia/Kolkata'], HYD: ['Hyderabad', 'Asia/Kolkata'], BOM: ['Mumbai', 'Asia/Kolkata'],
  DEL: ['Delhi', 'Asia/Kolkata'], SIN: ['Singapore', 'Asia/Singapore'], NRT: ['Tokyo', 'Asia/Tokyo'], SYD: ['Sydney', 'Australia/Sydney'],
};

/** Intervals that must stop when the page changes (the site navigates without reloading). */
const timers = new Set<number>();
export function every(ms: number, fn: () => void) { const id = window.setInterval(fn, ms); timers.add(id); return id; }
export function stop(id: number | undefined) { if (id !== undefined) { clearInterval(id); timers.delete(id); } }
export function stopAll() { timers.forEach((id) => clearInterval(id)); timers.clear(); }

export const clock = (s: number) => `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
