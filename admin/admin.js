/* Admin sign-in and dashboard figures, shared by /admin and /admin/dashboard.
 *
 * The credentials are hard-coded, as asked: this is a static site with no backend, so they ship in
 * this file and anyone who reads it can find them. Good enough to keep the dashboard out of a
 * customer's way; not a security boundary.
 *
 * Nothing is recorded yet, so the figures are SAMPLE data: seeded by the date, the same for a given
 * day on every visit, so the 30-day window rolls forward a day at a time and a reload never
 * reshuffles it. Swap dayFigures() for real analytics when there are some.
 */
const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'Visualizer@2026';
const SESSION_KEY = 'nc-admin-session';

const Admin = {
  checkLogin: (u, p) => String(u).trim().toLowerCase() === ADMIN_USERNAME && p === ADMIN_PASSWORD,
  isSignedIn: () => { try { return sessionStorage.getItem(SESSION_KEY) !== null; } catch (e) { return false; } },
  signIn: () => sessionStorage.setItem(SESSION_KEY, String(Date.now())),
  signOut: () => sessionStorage.removeItem(SESSION_KEY),
};

/* The fences, colours, layouts and extras customers pick in the configurator (index.html FENCE) */
const FENCE_STYLES = ['Picket', 'Vertical board', 'Composite panel', 'Herringbone', 'Geometric slat', 'Wired'];
const FENCE_COLOURS = [
  { label: 'Western Red Cedar', hex: '#A0623A' }, { label: 'Rustic pine', hex: '#B07A48' },
  { label: 'White', hex: '#F1EFEA' }, { label: 'Black', hex: '#1E1F21' }, { label: 'Espresso', hex: '#4A3226' },
];
const FENCE_LAYOUTS = ['Full perimeter', 'Back + sides', 'Front + sides', 'Front only'];
const FENCE_EXTRAS = ['Walk-through gate', 'Solar post lights', 'Decorative post caps', 'Double driveway gate'];

const WINDOW_DAYS = 30;
const AVERAGE_JOB = 5200;            // average installed fence, in dollars, for the pipeline estimate
const BASE_VISITORS = 150;           // visitors on an ordinary weekday when the visualizer went live
const LAUNCH = Date.UTC(2026, 5, 1); // the day it went live
const DAY = 86400000;

/* A small deterministic generator (mulberry32) seeded from a string */
function seeded(key) {
  let h = 1779033703 ^ key.length;
  for (let i = 0; i < key.length; i++) { h = Math.imul(h ^ key.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0; let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/* One day's figures: the same every time for that day */
function dayFigures(date) {
  const rand = seeded(`fencing:${dayKey(date)}`);
  const sinceLaunch = Math.max(0, (Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) - LAUNCH) / DAY);
  const growth = 1 + Math.min(sinceLaunch, 540) * 0.0045;
  const wd = date.getDay();
  const weekend = wd === 0 || wd === 6 ? 1.32 : wd === 1 ? 1.08 : 1;
  const visitors = Math.round(BASE_VISITORS * growth * weekend * (0.86 + rand() * 0.28));
  const started = Math.round(visitors * (0.58 + rand() * 0.1));
  const completed = Math.round(started * (0.6 + rand() * 0.1));
  const quotes = Math.round(completed * (0.1 + rand() * 0.05));
  const snapshots = Math.round(completed * (0.22 + rand() * 0.08));
  const surveys = Math.round(quotes * (0.55 + rand() * 0.15));
  return { date, visitors, started, completed, quotes, snapshots, surveys };
}

const KEYS = ['visitors', 'started', 'completed', 'quotes', 'snapshots', 'surveys'];
const sum = days => days.reduce((t, d) => { KEYS.forEach(k => t[k] += d[k]); return t; }, Object.fromEntries(KEYS.map(k => [k, 0])));
const daysEnding = (end, n) => Array.from({ length: n }, (_, i) => dayFigures(new Date(end.getFullYear(), end.getMonth(), end.getDate() - (n - 1 - i))));

/* The dashboard for the 30 days ending today (the day you sign in), and the 30 before for the change */
function dashboardFor(today = new Date()) {
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = daysEnding(end, WINDOW_DAYS);
  const before = daysEnding(new Date(end.getFullYear(), end.getMonth(), end.getDate() - WINDOW_DAYS), WINDOW_DAYS);
  const totals = sum(days), previous = sum(before);
  const rand = seeded(`fencing:window:${dayKey(end)}`);
  const mobile = 0.58 + rand() * 0.06, tablet = 0.09 + rand() * 0.03;
  return {
    from: days[0].date, to: end, days, totals, previous,
    averageJob: AVERAGE_JOB,
    pipeline: totals.quotes * AVERAGE_JOB, previousPipeline: previous.quotes * AVERAGE_JOB,
    minutes: Math.round((5.2 + rand() * 1.6) * 10) / 10,
    metres: Math.round(totals.quotes * (38 + rand() * 10)),
    devices: [{ label: 'Mobile', share: mobile }, { label: 'Desktop', share: 1 - mobile - tablet }, { label: 'Tablet', share: tablet }],
  };
}

/* Splits total over labels, the first the most popular, the same for a given key */
function split(labels, total, key) {
  const rand = seeded(key);
  const w = labels.map((_, i) => (1 / (1 + i * 0.45)) * (0.8 + rand() * 0.4));
  const all = w.reduce((a, b) => a + b, 0);
  const counts = w.map(x => Math.floor((x / all) * total));
  counts[0] += total - counts.reduce((a, b) => a + b, 0);
  return labels.map((label, i) => ({ label, count: counts[i] })).sort((a, b) => b.count - a.count);
}

const change = (now, before) => (before ? (now - before) / before : 0);
