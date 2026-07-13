// Simple in-memory sliding-window limiter. Good enough to blunt casual
// brute-forcing of invitation codes on a single-instance deployment; for a
// multi-instance production deployment, swap for a shared store (e.g. Redis).
const buckets = new Map<string, number[]>();

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 20;

export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (buckets.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  timestamps.push(now);
  buckets.set(key, timestamps);
  return timestamps.length > MAX_REQUESTS;
}
