// shortcut: counts live in one server instance's memory; use a shared store or a Vercel firewall rule if spam gets through.
const WINDOW = 10 * 60_000;
const MAX = 3;
const hits = new Map<string, number[]>();

/** True while `key` is within 3 requests per 10 minutes. */
export function allow(key: string, now = Date.now()): boolean {
  for (const [k, times] of hits) if (now - times[times.length - 1] >= WINDOW) hits.delete(k);
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return false;
  hits.set(key, [...recent, now]);
  return true;
}
